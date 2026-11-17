#!/usr/bin/env node
// Check that every source link in data/events.json (or --file data/cyber.json) still answers.
//
//   node scripts/check-links.mjs [--out report.json]
//
// Many news sites refuse scripted requests (401/403/429), so those count as "blocked",
// not broken. A 404/410 or a dead host is "gone" and worth a look by hand.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const out = argv.includes('--out') ? argv[argv.indexOf('--out') + 1] : null;
// --file data/cyber.json checks the cyber catalog instead
const file = argv.includes('--file') ? argv[argv.indexOf('--file') + 1] : join('data', 'events.json');
const cat = JSON.parse(readFileSync(join(ROOT, file), 'utf8'));
const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0';
const urls = new Map();
for (const e of cat.events) for (const s of e.sources) {
  if (!urls.has(s.url)) urls.set(s.url, []);
  urls.get(s.url).push(e.id);
}

async function check(url) {
  for (const method of ['HEAD', 'GET']) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 25000);
    try {
      const res = await fetch(url, { method, redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8' } });
      clearTimeout(timer);
      res.body?.cancel?.();
      if (method === 'HEAD' && (res.status === 405 || res.status === 403 || res.status === 404 || res.status >= 500)) continue;
      return { status: res.status, final: res.url };
    } catch (err) {
      clearTimeout(timer);
      if (method === 'GET') return { status: 0, error: String(err.cause?.code || err.name || err.message) };
    }
  }
  return { status: 0, error: 'no answer' };
}

const list = [...urls.keys()];
const results = {};
let i = 0;
async function worker() {
  while (i < list.length) {
    const url = list[i++];
    results[url] = await check(url);
  }
}
await Promise.all(Array.from({ length: 12 }, worker));

const kind = (r) => (r.status >= 200 && r.status < 400 ? 'ok' : [401, 403, 429, 451, 999].includes(r.status) ? 'blocked' : [404, 410].includes(r.status) ? 'gone' : 'error');
const tally = { ok: 0, blocked: 0, gone: 0, error: 0 };
const bad = [];
for (const [url, r] of Object.entries(results)) {
  const k = kind(r);
  tally[k]++;
  if (k === 'gone' || k === 'error') bad.push({ url, ...r, events: urls.get(url) });
}
console.log(`${list.length} source links: ${tally.ok} ok, ${tally.blocked} blocked by the site, ${tally.gone} gone, ${tally.error} no answer`);
for (const b of bad) console.log(`  ${b.status || b.error}  ${b.url}  (${b.events.join(', ')})`);
if (out) writeFileSync(out, JSON.stringify({ checked: new Date().toISOString(), tally, results }, null, 1));
