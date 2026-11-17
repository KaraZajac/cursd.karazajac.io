#!/usr/bin/env node
// Merge the research files (research/raw/<sector>.jsonl) into the catalog (data/events.json).
//
//   node scripts/merge-research.mjs [--reviewed YYYY-MM-DD]
//
// Each sector was researched separately, so one outage can appear in two files (an Azure
// failure that also broke Outlook, CrowdStrike seen from airlines and from banks). Records
// from different files that share an organisation or most of their title within two days
// are merged: the most severe record leads, the other sectors become `also`, and sources
// are pooled. Every merge is listed in research/merge-report.txt for review.
// Records already in data/events.json that are not in the research files (added by hand)
// are kept; a record's id never changes once published.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAW = join(ROOT, 'research', 'raw');
const OUT = join(ROOT, 'data', 'events.json');
const REPORT = join(ROOT, 'research', 'merge-report.txt');

const SECTORS = ['workplace', 'finance', 'aviation', 'consumer', 'cloud', 'telecom', 'public', 'commerce'];
const CAUSES = ['change', 'software', 'hardware', 'network', 'capacity', 'cyberattack', 'power', 'unknown'];
const argv = process.argv.slice(2);
const reviewedArg = argv.includes('--reviewed') ? argv[argv.indexOf('--reviewed') + 1] : null;

const report = [];
const log = (s) => report.push(s);

const ALIAS = new Map(Object.entries({
  'amazon web services': 'amazon', aws: 'amazon', 'amazon.com': 'amazon',
  'microsoft azure': 'microsoft', azure: 'microsoft', 'microsoft 365': 'microsoft', 'office 365': 'microsoft', 'github': 'github',
  facebook: 'meta', 'meta platforms': 'meta', instagram: 'meta', whatsapp: 'meta',
  twitter: 'x', 'x corp': 'x', 'x (twitter)': 'x', alphabet: 'google', 'google cloud': 'google', youtube: 'google',
  'federal aviation administration': 'faa', 'u.s. faa': 'faa', 'jpmorgan chase': 'chase', 'jpmorgan': 'chase', 'chase bank': 'chase',
  'at&t': 'att', 'att': 'att', 'crowdstrike': 'crowdstrike', 'nats': 'nats', 'british airways': 'british airways',
}));
const normOrg = (o) => {
  const k = String(o).toLowerCase().replace(/[.,]/g, '').replace(/\b(inc|corp|corporation|ltd|plc|llc|co|group|holdings)\b/g, '').replace(/\s+/g, ' ').trim();
  return ALIAS.get(k) ?? k;
};
const STOP = new Set('a an the of and or in on at to for by with from as is are was were be after over amid into out up down its their his her this that outage outages disrupts disrupted disruption hits hit leaves leave users customers worldwide global globally nationwide services service system systems failure fails failed goes went offline hours hour day days major widespread some many across us u.s. uk'.split(' '));
const tokens = (s) => new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
const jaccard = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n); };
const day = (d) => Math.floor(Date.parse(d + 'T00:00:00Z') / 864e5);
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');

function clean(r, file, line) {
  const problems = [];
  const str = (v) => (v == null ? null : String(v).trim() || null);
  const e = {
    date: str(r.date), start_utc: str(r.start_utc), duration_h: r.duration_h == null || r.duration_h === '' ? null : Number(r.duration_h),
    title: str(r.title), sector: str(r.sector)?.toLowerCase(), also: [], orgs: [], services: [], region: [],
    cause: str(r.cause)?.toLowerCase() ?? 'unknown', third_party: Boolean(r.third_party), cause_note: str(r.cause_note),
    severity: Number(r.severity), dd_peak: r.dd_peak == null || r.dd_peak === '' ? null : Number(r.dd_peak),
    impact: str(r.impact), summary: str(r.summary), sources: [],
  };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date ?? '')) problems.push(`bad date ${e.date}`);
  if (e.start_utc && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}Z$/.test(e.start_utc)) { problems.push(`start_utc ${e.start_utc} dropped`); e.start_utc = null; }
  if (e.duration_h != null && !(e.duration_h >= 0)) { problems.push(`duration ${r.duration_h} dropped`); e.duration_h = null; }
  if (e.dd_peak != null && !(e.dd_peak >= 0)) { problems.push(`dd_peak ${r.dd_peak} dropped`); e.dd_peak = null; }
  if (!SECTORS.includes(e.sector)) problems.push(`bad sector ${e.sector}`);
  if (![2, 3, 4, 5].includes(e.severity)) problems.push(`bad severity ${r.severity}`);
  if (!CAUSES.includes(e.cause)) { problems.push(`cause ${e.cause} -> unknown`); e.cause = 'unknown'; }
  e.also = [...new Set((r.also ?? []).map((s) => String(s).toLowerCase()).filter((s) => SECTORS.includes(s) && s !== e.sector))];
  e.orgs = [...new Set((r.orgs ?? []).map((s) => String(s).trim()).filter(Boolean))];
  e.services = [...new Set((r.services ?? []).map((s) => String(s).trim()).filter(Boolean))];
  e.region = [...new Set((r.region ?? []).map((s) => String(s).trim()).filter(Boolean).map((s) => (s.toLowerCase() === 'global' ? 'global' : s.toUpperCase())))];
  if (!e.region.length) e.region = ['global'];
  const seen = new Set();
  for (const s of r.sources ?? []) {
    const url = str(s?.url);
    if (!url || !/^https?:\/\//.test(url) || seen.has(url)) continue;
    seen.add(url);
    e.sources.push({ url, publisher: str(s.publisher) ?? new URL(url).hostname.replace(/^www\./, ''), date: str(s.date) });
  }
  if (!e.sources.length) problems.push('no source');
  if (!e.title) problems.push('no title');
  if (problems.length) log(`  ${file}:${line} ${e.date} ${e.title?.slice(0, 60)} — ${problems.join('; ')}`);
  const fatal = problems.some((p) => /^bad |^no /.test(p));
  return fatal ? null : e;
}

// ---- read the research files
const files = (await readdir(RAW)).filter((f) => f.endsWith('.jsonl')).sort();
const records = [];
log('PROBLEMS (fatal ones are dropped)');
for (const f of files) {
  const lines = (await readFile(join(RAW, f), 'utf8')).split('\n');
  lines.forEach((l, i) => {
    if (!l.trim()) return;
    let r;
    try { r = JSON.parse(l); } catch { log(`  ${f}:${i + 1} not JSON`); return; }
    const e = clean(r, f, i + 1);
    if (e) records.push({ ...e, _file: f, _orgs: new Set(e.orgs.map(normOrg)), _tok: tokens(`${e.title} ${e.services.join(' ')}`), _day: day(e.date) });
  });
}

// ---- duplicates inside one file (same date and nearly the same title)
const kept = [];
for (const r of records) {
  const dup = kept.find((k) => k._file === r._file && Math.abs(k._day - r._day) <= 1 && jaccard(k._tok, r._tok) >= 0.6);
  if (dup) { log(`SAME-FILE DUPLICATE dropped: ${r._file} ${r.date} "${r.title}" ~ "${dup.title}"`); continue; }
  kept.push(r);
}

// ---- merge across files
function similarity(a, b) {
  const dd = Math.abs(a._day - b._day);
  if (dd > 2) return 0;
  let orgs = 0;
  for (const o of a._orgs) if (b._orgs.has(o)) orgs++;
  const orgScore = orgs ? orgs / Math.min(a._orgs.size, b._orgs.size) : 0;
  const t = jaccard(a._tok, b._tok);
  if (!orgs && t < 0.45) return 0;
  // A shared organisation is not enough on its own: Microsoft, Google, Amazon and Apple run
  // many services, and two of them can fail on the same day for unrelated reasons.
  if (t < 0.12) return 0;
  return 0.5 * orgScore + 0.5 * t - 0.1 * dd + (a.cause === b.cause ? 0.05 : 0);
}
const groups = kept.map((r) => [r]);
const groupOf = new Map(kept.map((r, i) => [r, i]));
const pairs = [];
for (let i = 0; i < kept.length; i++) for (let j = i + 1; j < kept.length; j++) {
  if (kept[i]._file === kept[j]._file) continue;
  const s = similarity(kept[i], kept[j]);
  if (s >= 0.4) pairs.push([s, kept[i], kept[j]]);
}
pairs.sort((a, b) => b[0] - a[0]);
log('\nMERGES (similarity, then the two records)');
for (const [s, a, b] of pairs) {
  const ga = groupOf.get(a), gb = groupOf.get(b);
  if (ga === gb) continue;
  // never put two records from the same file into one group: they are separate events
  const filesA = new Set(groups[ga].map((r) => r._file));
  if (groups[gb].some((r) => filesA.has(r._file))) { log(`  skipped ${s.toFixed(2)} (same-file clash): ${a.date} "${a.title}" | ${b.date} "${b.title}"`); continue; }
  log(`  ${s.toFixed(2)}  ${a._file.replace('.jsonl', '')} ${a.date} "${a.title}"\n        ${b._file.replace('.jsonl', '')} ${b.date} "${b.title}"`);
  for (const r of groups[gb]) groupOf.set(r, ga);
  groups[ga].push(...groups[gb]);
  groups[gb] = [];
}

const byId = new Map();
const old = existsSync(OUT) ? JSON.parse(await readFile(OUT, 'utf8')) : { events: [] };
const oldByKey = new Map();
for (const e of old.events) for (const k of [`${e.date}|${e.title}`, ...(e.keys ?? [])]) oldByKey.set(k, e);

const merged = [];
for (const g of groups) {
  if (!g.length) continue;
  g.sort((a, b) => b.severity - a.severity || b.sources.length - a.sources.length || (b.summary?.length ?? 0) - (a.summary?.length ?? 0));
  const lead = g[0];
  const e = { ...lead };
  for (const r of g.slice(1)) {
    if (r.sector !== e.sector) e.also.push(r.sector);
    e.also.push(...r.also);
    e.orgs.push(...r.orgs);
    e.services.push(...r.services);
    e.region.push(...r.region);
    if (r.dd_peak != null) e.dd_peak = Math.max(e.dd_peak ?? 0, r.dd_peak);
    if (e.duration_h == null && r.duration_h != null) e.duration_h = r.duration_h;
    if (!e.start_utc && r.start_utc) e.start_utc = r.start_utc;
    for (const s of r.sources) if (!e.sources.some((x) => x.url === s.url)) e.sources.push(s);
  }
  e.also = [...new Set(e.also)].filter((s) => s !== e.sector);
  e.orgs = [...new Set(e.orgs)];
  e.services = [...new Set(e.services)];
  e.region = [...new Set(e.region)];
  if (e.region.includes('global')) e.region = ['global'];
  e.sources = e.sources.slice(0, 5);
  // Keep a published id even if another member of the group now leads it.
  const prev = g.map((r) => oldByKey.get(`${r.date}|${r.title}`)).find(Boolean);
  let id = prev?.id ?? `${e.date}-${slug(e.title).split('-').slice(0, 7).join('-')}`;
  while (byId.has(id)) id += '-b';
  byId.set(id, true);
  const { _file, _orgs, _tok, _day, ...rest } = e;
  merged.push({ id, ...rest, found_by: [...new Set(g.map((r) => r._file.replace('.jsonl', '')))], _keys: g.map((r) => `${r.date}|${r.title}`) });
}

// ---- corrections from the verification pass (research/fixes.json):
//   { "fix": { "<id>": { "date": "...", "severity": 3, ... , "why": "..." } },
//     "drop": { "<id>": "why" },
//     "drop_sources": { "<url>": "why" } }
const FIXES = join(ROOT, 'research', 'fixes.json');
if (existsSync(FIXES)) {
  const fx = JSON.parse(await readFile(FIXES, 'utf8'));
  log('\nCORRECTIONS (research/fixes.json)');
  for (const [id, why] of Object.entries(fx.drop ?? {})) {
    const i = merged.findIndex((e) => e.id === id);
    if (i < 0) { log(`  drop ${id}: NOT FOUND`); continue; }
    merged.splice(i, 1);
    log(`  dropped ${id}: ${why}`);
  }
  for (const [id, change] of Object.entries(fx.fix ?? {})) {
    const e = merged.find((x) => x.id === id);
    if (!e) { log(`  fix ${id}: NOT FOUND`); continue; }
    const { why, ...fields } = change;
    for (const [k, v] of Object.entries(fields)) e[k] = v;
    log(`  fixed ${id}: ${JSON.stringify(fields)} (${why ?? ''})`);
  }
  for (const [url, why] of Object.entries(fx.drop_sources ?? {})) {
    for (const e of merged) {
      if (e.sources.length > 1 && e.sources.some((s) => s.url === url)) {
        e.sources = e.sources.filter((s) => s.url !== url);
        log(`  removed source from ${e.id}: ${url} (${why})`);
      }
    }
  }
}
// keep hand-added records that are not in the research files
for (const e of old.events) if (!e.found_by?.length && !byId.has(e.id)) { merged.push(e); log(`KEPT hand-added ${e.id}`); }

for (const e of merged) { if (e._keys) { e.keys = e._keys; delete e._keys; } }
merged.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.severity - a.severity));
const out = {
  reviewed: reviewedArg ?? old.reviewed ?? new Date().toISOString().slice(0, 10),
  about: 'CURSD outage catalog: notable unplanned outages of digital services, IT systems and communications networks, 2016 to the review date. Severity 2 (moderate) to 5 (severe). See https://cursd.karazajac.io/method/ for the rules.',
  count: merged.length,
  events: merged,
};
await writeFile(OUT, JSON.stringify(out, null, 1) + '\n');
await writeFile(REPORT, report.join('\n') + '\n');
const per = {};
for (const e of merged) per[e.date.slice(0, 4)] = (per[e.date.slice(0, 4)] ?? 0) + 1;
console.log(`${records.length} research records -> ${merged.length} events (${records.length - merged.length} merged or dropped)`);
console.log('per year', JSON.stringify(per));
console.log(`report: ${REPORT}`);
