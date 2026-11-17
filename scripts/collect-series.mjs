#!/usr/bin/env node
// Collect monthly cyber and attention series from open APIs into data/series/<id>.json.
//
//   node scripts/collect-series.mjs            update the recent months of every series
//   node scripts/collect-series.mjs --full     rebuild every series from its start
//   node scripts/collect-series.mjs nvd        only the named series
//
// Series (monthly):
//   kev         CISA Known Exploited Vulnerabilities added per month (the catalog is one JSON file)
//   nvd         CVEs published per month in NIST's National Vulnerability Database, from 2006
//   ransomware  ransomware leak-site victim posts per month, from ransomware.live (counts only)
//   hn-outage   Hacker News stories with 100+ points about outages, from 2007 (Algolia search)
//   hn-cyber    Hacker News stories with 100+ points about attacks, breaches and ransomware
// A quiet run rewrites nothing.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'data', 'series');
const UA = 'CURSD outage research (https://cursd.karazajac.io)';
const args = process.argv.slice(2);
const full = args.includes('--full');
const only = new Set(args.filter((a) => !a.startsWith('--')));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, { json = true, tries = 4, pause = 3000 } = {}) {
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'application/json' } });
      if (res.status === 429 || res.status === 403 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { fatal: true });
      return json ? await res.json() : await res.text();
    } catch (err) {
      if (err.fatal || i === tries) throw err;
      await sleep(pause * i);
    }
  }
}

const pad = (n) => String(n).padStart(2, '0');
function months(from, to) {
  const out = [];
  let [y, m] = from.split('-').map(Number);
  const [y1, m1] = to.split('-').map(Number);
  while (y < y1 || (y === y1 && m <= m1)) { out.push(`${y}-${pad(m)}`); m === 12 ? (y++, (m = 1)) : m++; }
  return out;
}
const thisMonth = new Date().toISOString().slice(0, 7);
const monthEnd = (ym) => { const [y, m] = ym.split('-').map(Number); return new Date(Date.UTC(y, m, 0)).getUTCDate(); };
const epoch = (iso) => Math.floor(Date.parse(iso) / 1000);

// Months to (re)fetch: everything on --full or for a new series, otherwise the last two.
function todo(old, start) {
  const all = months(start, thisMonth);
  if (full || !old) return all;
  const have = new Set(old.values.map((v) => v.period));
  return all.filter((p, i) => i >= all.length - 2 || !have.has(p));
}

const SERIES = {
  kev: {
    name: 'Known exploited vulnerabilities added by CISA', unit: 'vulnerabilities per month',
    source: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
    note: 'Vulnerabilities CISA added to its Known Exploited Vulnerabilities catalog each month (catalog started 2021-11; the first months include a backlog). "ransomware" counts those CISA marks as known to be used in ransomware campaigns.',
    async build() {
      const d = await get('https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json');
      const by = new Map(), rw = new Map();
      for (const v of d.vulnerabilities) {
        const p = v.dateAdded.slice(0, 7);
        by.set(p, (by.get(p) ?? 0) + 1);
        if (v.knownRansomwareCampaignUse === 'Known') rw.set(p, (rw.get(p) ?? 0) + 1);
      }
      return months('2021-11', thisMonth).map((p) => ({ period: p, value: by.get(p) ?? 0, ransomware: rw.get(p) ?? 0 }));
    },
  },
  nvd: {
    name: 'CVEs published in the National Vulnerability Database', unit: 'CVEs per month', start: '2006-01',
    source: 'https://nvd.nist.gov/developers/vulnerabilities',
    note: 'CVE records first published in NIST NVD each month (pubStartDate/pubEndDate query, totalResults). Includes later-rejected records. This product uses the NVD API but is not endorsed or certified by the NVD.',
    async month(p, old) {
      const days = monthEnd(p);
      const url = `https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=${p}-01T00:00:00.000&pubEndDate=${p}-${days}T23:59:59.999&resultsPerPage=1`;
      const d = await get(url, { tries: 6, pause: 7000 });
      await sleep(6500); // the public API allows 5 requests in 30 seconds
      return d.totalResults;
    },
  },
  ransomware: {
    name: 'Ransomware leak-site victim posts', unit: 'victims posted per month', start: '2020-01',
    source: 'https://www.ransomware.live/',
    note: 'Victims published on ransomware groups\' leak sites each month, as tracked by ransomware.live (counts only; names are not stored). Leak-site posts undercount attacks (paid victims are not posted) and include some false claims; ransomware.live removes groups it judges unreliable.',
    // ransomware.live's free API allows one request a minute per endpoint, so a routine run
    // reads only the current and previous month, a minute apart.
    async month(p) {
      const [y, m] = p.split('-');
      const d = await get(`https://api.ransomware.live/v2/victims/${y}/${m}`, { tries: 2, pause: 65000 });
      await sleep(61000);
      return Array.isArray(d) ? d.length : null;
    },
  },
  'hn-outage': {
    name: 'Hacker News front-page stories about outages', unit: 'stories with 100+ points per month', start: '2007-03',
    source: 'https://hn.algolia.com/',
    note: 'Stories on Hacker News with at least 100 points whose text matches "outage", by submission month (Algolia HN Search API, nbHits). A measure of what reached tech news, not of outages themselves; Hacker News itself grew over the period.',
    query: 'outage',
  },
  'hn-cyber': {
    name: 'Hacker News front-page stories about cyberattacks', unit: 'stories with 100+ points per month', start: '2007-03',
    source: 'https://hn.algolia.com/',
    note: 'Stories on Hacker News with at least 100 points matching "ransomware", "cyberattack", "hacked" or "DDoS" (counted separately and summed, so a story matching two terms counts twice). A measure of attention, not of attacks.',
    query: ['ransomware', 'cyberattack', 'hacked', 'ddos'],
  },
};

async function hnCount(query, p) {
  const [y, m] = p.split('-').map(Number);
  const from = epoch(`${p}-01T00:00:00Z`), to = epoch(m === 12 ? `${y + 1}-01-01T00:00:00Z` : `${y}-${pad(m + 1)}-01T00:00:00Z`);
  const qs = new URLSearchParams({ query, tags: 'story', numericFilters: `created_at_i>=${from},created_at_i<${to},points>=100`, hitsPerPage: '0' });
  const d = await get(`https://hn.algolia.com/api/v1/search?${qs}`);
  await sleep(250);
  return d.nbHits;
}
for (const id of ['hn-outage', 'hn-cyber']) {
  const s = SERIES[id];
  s.month = async (p) => {
    let n = 0;
    for (const q of [].concat(s.query)) n += await hnCount(q, p);
    return n;
  };
}

await mkdir(DIR, { recursive: true });
let failed = 0;
for (const [id, s] of Object.entries(SERIES)) {
  if (only.size && !only.has(id)) continue;
  const file = join(DIR, `${id}.json`);
  const old = existsSync(file) ? JSON.parse(await readFile(file, 'utf8')) : null;
  try {
    let values;
    if (s.build) values = await s.build();
    else {
      const map = new Map((old?.values ?? []).map((v) => [v.period, v]));
      const list = todo(old, s.start);
      for (const p of list) {
        const value = await s.month(p, old);
        if (value != null) map.set(p, { period: p, value });
      }
      values = [...map.values()].sort((a, b) => (a.period < b.period ? -1 : 1));
    }
    const out = { id, name: s.name, unit: s.unit, source: s.source, note: s.note, partial_month: thisMonth, values };
    const same = old && JSON.stringify({ ...old, partial_month: null }) === JSON.stringify({ ...out, partial_month: null });
    if (!same) await writeFile(file, JSON.stringify(out, null, 1) + '\n');
    console.log(`${id.padEnd(11)} ${values.length} months, latest ${values.at(-1)?.period} = ${values.at(-1)?.value}${same ? ' (unchanged)' : ''}`);
  } catch (err) {
    failed++;
    console.error(`${id}: FAILED ${err.message}`);
  }
}
process.exitCode = failed ? 1 : 0;
