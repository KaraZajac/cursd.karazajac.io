#!/usr/bin/env node
// Collect incident histories from public Atlassian Statuspage pages.
//
//   node scripts/collect-statuspage.mjs            refresh every service (recent quarters only
//                                                  when a service already has a history)
//   node scripts/collect-statuspage.mjs --full     walk every service back to FLOOR
//   node scripts/collect-statuspage.mjs github     only the named services
//
// Each page publishes /history.json?page=N, three months per page, newest first. We keep
// every incident the company rated minor, major or critical (impact "none" is informational)
// and write data/status/<id>.json. The companies rate their own incidents, so these series
// say how often each company *declared* a problem; they are not independent measurements.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'data', 'status');
const FLOOR = '2016-01-01';
const UA = 'CURSD outage research (https://cursd.karazajac.io)';
const PAUSE_MS = 400;
const RECENT_PAGES = 2; // an incremental run re-reads the last six months
const TIMEOUT_MS = 90_000; // some pages take half a minute to answer the first request of the day
const AT_ONCE = 6; // services read side by side; each host still gets one request at a time

const args = process.argv.slice(2);
const full = args.includes('--full');
const only = new Set(args.filter((a) => !a.startsWith('--')));

const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const MONTH_NAMES = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7, August: 8, September: 9, October: 10, November: 11, December: 12 };
// Hours to add to the displayed local time to get UTC.
const TZ = { UTC: 0, GMT: 0, Z: 0, PST: 8, PDT: 7, MST: 7, MDT: 6, CST: 6, CDT: 5, EST: 5, EDT: 4, AKST: 9, AKDT: 8, HST: 10, BST: -1, IST: -5.5, CET: -1, CEST: -2, EET: -2, EEST: -3, AEST: -10, AEDT: -11, JST: -9, SGT: -8, NZST: -12, NZDT: -13 };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(url) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' }, signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      if (!res.ok) return { error: `HTTP ${res.status}` };
      // A redirect to another host can drop the ?page= parameter and serve page 1 again.
      if (!res.url.includes('page=')) return { error: `redirected to ${res.url}; use that host` };
      return await res.json();
    } catch (err) {
      if (attempt === 4) return { error: String(err.message || err) };
      await sleep(2000 * attempt);
    }
  }
}

const pad = (n) => String(n).padStart(2, '0');

// "Nov <var data-var='date'>16</var>, <var data-var='time'>11:59</var> - <var data-var='time'>16:26</var> UTC"
// "Oct <var ...>31</var>, <var ...>22:00</var> - Nov <var ...> 1</var>, <var ...>02:10</var> PDT"
function parseWhen(stamp, year, month) {
  const text = String(stamp || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const m = text.match(/^([A-Z][a-z]{2}) (\d{1,2}), (\d{1,2}):(\d{2})(?: - (?:([A-Z][a-z]{2}) (\d{1,2}), )?(\d{1,2}):(\d{2}))? ?([A-Z]{1,5})?$/);
  if (!m) return null;
  const [, mon1, d1, h1, mi1, mon2, d2, h2, mi2, tz] = m;
  const shift = TZ[tz ?? 'UTC'] ?? 0;
  const m1 = MONTHS[mon1];
  // The month container gives the year. An incident listed in January that started in December
  // belongs to the previous year.
  let y1 = year;
  if (m1 === 12 && month === 1) y1 = year - 1;
  const toUTC = (y, mo, d, h, mi) => new Date(Date.UTC(y, mo - 1, d, h, mi) + shift * 3600e3);
  const start = toUTC(y1, m1, +d1, +h1, +mi1);
  let end = null;
  if (h2 !== undefined) {
    const m2 = mon2 ? MONTHS[mon2] : m1;
    const y2 = m2 < m1 ? y1 + 1 : y1;
    end = toUTC(y2, m2, mon2 ? +d2 : +d1, +h2, +mi2);
    if (end < start) end = new Date(end.getTime() + 86400e3); // ran past midnight, no date shown
  }
  return { start, end, tz: tz ?? 'UTC' };
}

const iso = (d) => (d ? d.toISOString().replace(/:\d{2}\.\d{3}Z$/, 'Z') : null);

async function collect(svc, existing) {
  const out = new Map((existing?.incidents ?? []).map((i) => [i.code, i]));
  let created = existing?.page_created ?? null;
  let name = existing?.page_name ?? svc.name;
  let pages = 0;
  let oldest = null;
  const maxPages = full || !existing ? 60 : RECENT_PAGES;
  for (let page = 1; page <= maxPages; page++) {
    const data = await getJSON(`https://${svc.host}/history.json?page=${page}`);
    pages++;
    if (data.error) {
      if (page === 1) throw new Error(`${svc.host}: ${data.error}`);
      break;
    }
    created = data.page_status?.page?.created_at?.slice(0, 10) ?? created;
    name = data.page_status?.page?.name ?? name;
    for (const mo of data.months ?? []) {
      const month = MONTH_NAMES[mo.name];
      for (const inc of mo.incidents ?? []) {
        if (!['minor', 'major', 'critical'].includes(inc.impact)) continue;
        const when = parseWhen(inc.timestamp, mo.year, month);
        const start = when?.start ?? new Date(Date.UTC(mo.year, month - 1, 1));
        out.set(inc.code, {
          code: inc.code,
          title: String(inc.name ?? '').slice(0, 200),
          impact: inc.impact,
          start: iso(start),
          end: iso(when?.end ?? null),
          minutes: when?.end ? Math.round((when.end - start) / 60000) : null,
          approx: !when, // true when only the month is known
        });
      }
    }
    oldest = data.start_time?.slice(0, 10) ?? oldest;
    if (!oldest || oldest <= FLOOR) break;
    if (created && data.end_time && data.end_time.slice(0, 10) < created) break;
    await sleep(PAUSE_MS);
  }
  const incidents = [...out.values()].filter((i) => i.start >= FLOOR).sort((a, b) => (a.start < b.start ? 1 : a.start > b.start ? -1 : a.code < b.code ? -1 : 1));
  // A history counts from the later of the page's creation and the floor, unless an
  // existing file already reaches further back.
  const since = existing?.since ?? [created, FLOOR].filter(Boolean).sort().at(-1);
  // Some pages were created years before their first published incident (old incidents
  // deleted or never posted). The analysis starts each baseline at the later of the two.
  const firstIncident = incidents.length ? incidents.at(-1).start.slice(0, 10) : null;
  return {
    id: svc.id, name: svc.name, page_name: name, host: svc.host, sector: svc.sector,
    page_created: created, since, first_incident: firstIncident,
    collected: new Date().toISOString().slice(0, 19) + 'Z', pages_read: pages, incidents,
  };
}

const services = JSON.parse(await readFile(join(DIR, 'services.json'), 'utf8'));
await mkdir(DIR, { recursive: true });
// Compare everything but the bookkeeping, so a quiet day writes nothing (and commits nothing).
const essence = (r) => JSON.stringify({ ...r, collected: null, pages_read: null });
let failed = 0;
const queue = services.filter((svc) => !only.size || only.has(svc.id));
async function worker() {
  while (queue.length) {
    const svc = queue.shift();
    const file = join(DIR, `${svc.id}.json`);
    const existing = existsSync(file) ? JSON.parse(await readFile(file, 'utf8')) : null;
    try {
      const res = await collect(svc, existing);
      if (!existing || essence(existing) !== essence(res)) await writeFile(file, JSON.stringify(res, null, 1) + '\n');
      const by = {};
      for (const i of res.incidents) by[i.impact] = (by[i.impact] ?? 0) + 1;
      console.log(`${svc.id.padEnd(12)} since ${res.since}  ${String(res.incidents.length).padStart(5)} incidents  ${JSON.stringify(by)}  (${res.pages_read} pages)`);
    } catch (err) {
      failed++;
      console.error(`${svc.id}: FAILED ${err.message}`);
    }
  }
}
await Promise.all(Array.from({ length: AT_ONCE }, worker));
// One small file records the day the pages were last read; the site judges the last 90 days
// up to that day.
if (!only.size && failed < services.length) {
  const stamp = join(ROOT, 'data', 'collected.json');
  const prev = existsSync(stamp) ? JSON.parse(await readFile(stamp, 'utf8')) : {};
  const today = new Date().toISOString().slice(0, 10);
  if (prev.status_pages !== today) await writeFile(stamp, JSON.stringify({ ...prev, status_pages: today }, null, 1) + '\n');
}
process.exitCode = failed ? 1 : 0;
