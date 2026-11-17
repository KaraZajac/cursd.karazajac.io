#!/usr/bin/env node
// Collect the official status feeds that only show recent history, and keep what they show.
//
//   node scripts/collect-feeds.mjs
//
// Google Cloud, Google Workspace, Slack and AWS publish roughly the last year of incidents;
// Apple's System Status page shows only the last few days. Each run merges what the feed
// shows now into data/feeds/<id>.json, so the history grows from 2026-11-17 onwards.
// Nothing is ever dropped from a file.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'data', 'feeds');
const UA = 'CURSD outage research (https://cursd.karazajac.io)';

async function fetchBytes(url) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
}
const fetchJSON = async (url) => {
  let buf = await fetchBytes(url);
  if (buf[0] === 0x1f && buf[1] === 0x8b) buf = gunzipSync(buf); // AWS serves a gzip body
  return JSON.parse(buf.toString('utf8'));
};
const firstLine = (s, n = 240) => String(s ?? '').replace(/\*\*[^*]+:\*\*/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const iso = (v) => (v == null || v === '' ? null : new Date(v).toISOString().replace(/:\d{2}\.\d{3}Z$/, 'Z'));

// Each feed returns a list of records with a stable `key`.
const FEEDS = {
  gcp: {
    name: 'Google Cloud', url: 'https://status.cloud.google.com/incidents.json', sector: 'cloud',
    parse: (list) => list.map((x) => ({
      key: x.id, start: iso(x.begin), end: iso(x.end), severity: x.severity, impact: x.status_impact,
      service: x.service_name, title: firstLine(x.external_desc), url: `https://status.cloud.google.com/${x.uri}`,
    })),
  },
  workspace: {
    name: 'Google Workspace', url: 'https://www.google.com/appsstatus/dashboard/incidents.json', sector: 'workplace',
    parse: (list) => list.map((x) => ({
      key: x.id, start: iso(x.begin), end: iso(x.end), severity: x.severity, impact: x.status_impact,
      service: x.service_name, title: firstLine(x.external_desc), url: `https://www.google.com/appsstatus/dashboard/${x.uri}`,
    })),
  },
  slack: {
    name: 'Slack', url: 'https://slack-status.com/api/v2.0.0/history', sector: 'workplace',
    parse: (list) => list.filter((x) => x.type === 'incident').map((x) => ({
      key: String(x.id), start: iso(x.date_created), end: x.status === 'resolved' ? iso(x.date_updated) : null,
      severity: null, impact: x.type, service: (x.services ?? []).join(', '), title: firstLine(x.title), url: x.url,
    })),
  },
  aws: {
    name: 'AWS', url: 'https://history-events-us-west-2-prod.s3.amazonaws.com/historyevents.json', sector: 'cloud',
    parse: (obj) => Object.entries(obj).flatMap(([service, events]) => events.map((x) => {
      const log = (x.event_log ?? []).map((e) => Number(e.timestamp)).filter(Boolean).sort((a, b) => a - b);
      return {
        key: x.arn ?? `${service}-${x.date}`, start: iso(Number(x.date) * 1000),
        end: log.length ? iso(log.at(-1) * 1000) : null, severity: x.status, impact: null,
        service, title: firstLine(x.summary), url: 'https://health.aws.amazon.com/health/status',
      };
    })),
  },
  apple: {
    name: 'Apple System Status', url: 'https://www.apple.com/support/systemstatus/data/system_status_en_US.js', sector: 'consumer',
    raw: true,
    parse: (text) => {
      const json = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
      // One Apple event can be listed under several services; keep one record per event and
      // collect the services it touched.
      const byKey = new Map();
      for (const svc of json.services ?? []) {
        for (const e of svc.events ?? []) {
          const key = `${e.messageId}-${e.epochStartDate}`;
          const rec = byKey.get(key) ?? {
            key, start: iso(e.epochStartDate), end: iso(e.epochEndDate), severity: e.statusType,
            impact: e.usersAffected ?? null, service: '', services: [], title: firstLine(e.message),
            url: 'https://www.apple.com/support/systemstatus/', status: e.eventStatus,
          };
          rec.services.push(svc.serviceName);
          rec.service = rec.services.join(', ');
          if (e.epochEndDate) rec.end = iso(e.epochEndDate);
          rec.status = e.eventStatus;
          byKey.set(key, rec);
        }
      }
      return [...byKey.values()];
    },
  },
};

await mkdir(DIR, { recursive: true });
const now = new Date().toISOString().slice(0, 19) + 'Z';
let failed = 0;
for (const [id, feed] of Object.entries(FEEDS)) {
  const file = join(DIR, `${id}.json`);
  const old = existsSync(file) ? JSON.parse(await readFile(file, 'utf8')) : null;
  try {
    const body = feed.raw ? (await fetchBytes(feed.url)).toString('utf8') : await fetchJSON(feed.url);
    const fresh = feed.parse(body);
    const merged = new Map((old?.records ?? []).map((r) => [r.key, r]));
    let added = 0;
    for (const r of fresh) {
      if (!merged.has(r.key)) added++;
      const prev = merged.get(r.key);
      // Keep the first time we saw a record; a later run may add its end time.
      merged.set(r.key, { ...prev, ...r, first_seen: prev?.first_seen ?? now });
    }
    const records = [...merged.values()].sort((a, b) => {
      const x = a.start ?? '', y = b.start ?? '';
      return x < y ? 1 : x > y ? -1 : a.key < b.key ? -1 : 1; // stable: newest first, then by key
    });
    const out = {
      id, name: feed.name, sector: feed.sector, source: feed.url,
      tracking_since: old?.tracking_since ?? now.slice(0, 10), records,
    };
    if (!old || JSON.stringify(old) !== JSON.stringify(out)) await writeFile(file, JSON.stringify(out, null, 1) + '\n');
    console.log(`${id.padEnd(10)} ${String(fresh.length).padStart(4)} listed now, ${added} new, ${records.length} kept`);
  } catch (err) {
    failed++;
    console.error(`${id}: FAILED ${err.message}`);
  }
}
if (failed < Object.keys(FEEDS).length) {
  const stamp = join(ROOT, 'data', 'collected.json');
  const prev = existsSync(stamp) ? JSON.parse(await readFile(stamp, 'utf8')) : {};
  const today = now.slice(0, 10);
  if (prev.feeds !== today) await writeFile(stamp, JSON.stringify({ ...prev, feeds: today }, null, 1) + '\n');
}
process.exitCode = failed ? 1 : 0;
