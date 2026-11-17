#!/usr/bin/env node
// Merge the cyber research files (research/raw/cyber-*.jsonl) into data/cyber.json.
//
//   node scripts/merge-cyber.mjs [--reviewed YYYY-MM-DD]
//
// The eras were researched separately, so an event near an era boundary (or a long campaign)
// can appear twice. Records from different files that share a victim or most of their title
// within ten days are merged. Corrections live in research/fixes-cyber.json
// ({"fix": {id: {...}}, "drop": {id: why}}). Ids never change once published.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const RAW = join(ROOT, 'research', 'raw');
const OUT = join(ROOT, 'data', 'cyber.json');
const REPORT = join(ROOT, 'research', 'merge-cyber-report.txt');
const SECTORS = ['workplace', 'finance', 'aviation', 'consumer', 'cloud', 'telecom', 'public', 'commerce'];
const KINDS = ['ransomware', 'wiper', 'ddos', 'supply-chain', 'intrusion', 'vulnerability', 'sabotage', 'hacktivism'];
const DISRUPTION = ['outage', 'degraded', 'possible'];
const ACTORS = ['state', 'criminal', 'hacktivist', 'insider', 'unknown'];
const argv = process.argv.slice(2);
const reviewedArg = argv.includes('--reviewed') ? argv[argv.indexOf('--reviewed') + 1] : null;
const report = [];
const log = (s) => report.push(s);

const STOP = new Set('a an the of and or in on at to for by with from as is are was were be after over amid into out up down its their attack attacks cyberattack cyber ransomware hit hits disrupts disrupted takes take offline systems system services network networks major global worldwide'.split(' '));
const tokens = (s) => new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
const jaccard = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n); };
const norm = (o) => String(o).toLowerCase().replace(/[.,()]/g, '').replace(/\b(inc|corp|corporation|ltd|plc|llc|co|group|holdings)\b/g, '').replace(/\s+/g, ' ').trim();
const day = (d) => Math.floor(Date.parse(d + 'T00:00:00Z') / 864e5);
const slug = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
const str = (v) => (v == null ? null : String(v).trim() || null);

function clean(r, file, line) {
  const problems = [];
  const e = {
    date: str(r.date), title: str(r.title), kind: str(r.kind)?.toLowerCase(), disruption: str(r.disruption)?.toLowerCase(),
    severity: Number(r.severity), sectors: [...new Set((r.sectors ?? []).map((s) => String(s).toLowerCase()).filter((s) => SECTORS.includes(s)))],
    orgs: [...new Set((r.orgs ?? []).map((s) => String(s).trim()).filter(Boolean))],
    actor: str(r.actor), actor_type: str(r.actor_type)?.toLowerCase() ?? 'unknown',
    region: [...new Set((r.region ?? []).map((s) => String(s).trim()).filter(Boolean).map((s) => (s.toLowerCase() === 'global' ? 'global' : s.toUpperCase())))],
    duration_h: r.duration_h == null || r.duration_h === '' ? null : Number(r.duration_h),
    impact: str(r.impact), summary: str(r.summary), outage_id: str(r.outage_id), sources: [],
  };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date ?? '')) problems.push(`bad date ${e.date}`);
  if (!KINDS.includes(e.kind)) problems.push(`bad kind ${e.kind}`);
  if (!DISRUPTION.includes(e.disruption)) problems.push(`bad disruption ${e.disruption}`);
  if (![2, 3, 4, 5].includes(e.severity)) problems.push(`bad severity ${r.severity}`);
  if (!ACTORS.includes(e.actor_type)) { problems.push(`actor_type ${e.actor_type} -> unknown`); e.actor_type = 'unknown'; }
  if (!e.sectors.length) problems.push('no sector');
  if (e.duration_h != null && !(e.duration_h >= 0)) e.duration_h = null;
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
  if (problems.length) log(`  ${file}:${line} ${e.date} ${e.title?.slice(0, 60)}: ${problems.join('; ')}`);
  return problems.some((p) => /^bad |^no /.test(p)) ? null : e;
}

const files = (await readdir(RAW)).filter((f) => /^cyber-.*\.jsonl$/.test(f)).sort();
const records = [];
log('PROBLEMS (fatal ones are dropped)');
for (const f of files) {
  (await readFile(join(RAW, f), 'utf8')).split('\n').forEach((l, i) => {
    if (!l.trim()) return;
    let r;
    try { r = JSON.parse(l); } catch { log(`  ${f}:${i + 1} not JSON`); return; }
    const e = clean(r, f, i + 1);
    if (e) records.push({ ...e, _file: f, _orgs: new Set(e.orgs.map(norm)), _tok: tokens(`${e.title} ${e.orgs.join(' ')}`), _day: day(e.date) });
  });
}

const groups = records.map((r) => [r]);
const groupOf = new Map(records.map((r, i) => [r, i]));
log('\nMERGES');
for (let i = 0; i < records.length; i++) for (let j = i + 1; j < records.length; j++) {
  const a = records[i], b = records[j];
  if (Math.abs(a._day - b._day) > 10) continue;
  let shared = 0;
  for (const o of a._orgs) if (b._orgs.has(o)) shared++;
  const t = jaccard(a._tok, b._tok);
  const sameFile = a._file === b._file;
  if (!((shared && t >= 0.2) || t >= 0.5)) continue;
  if (sameFile && t < 0.6) continue;
  const ga = groupOf.get(a), gb = groupOf.get(b);
  if (ga === gb) continue;
  log(`  ${t.toFixed(2)} ${a._file} ${a.date} "${a.title}"\n       ${b._file} ${b.date} "${b.title}"`);
  for (const r of groups[gb]) groupOf.set(r, ga);
  groups[ga].push(...groups[gb]);
  groups[gb] = [];
}

const old = existsSync(OUT) ? JSON.parse(await readFile(OUT, 'utf8')) : { events: [] };
const oldByKey = new Map();
for (const e of old.events) for (const k of [`${e.date}|${e.title}`, ...(e.keys ?? [])]) oldByKey.set(k, e);
const ids = new Set();
const out = [];
for (const g of groups) {
  if (!g.length) continue;
  g.sort((a, b) => b.severity - a.severity || b.sources.length - a.sources.length || a._day - b._day);
  const e = { ...g[0] };
  for (const r of g.slice(1)) {
    e.sectors.push(...r.sectors); e.orgs.push(...r.orgs); e.region.push(...r.region);
    if (!e.outage_id && r.outage_id) e.outage_id = r.outage_id;
    if (e.duration_h == null && r.duration_h != null) e.duration_h = r.duration_h;
    for (const s of r.sources) if (!e.sources.some((x) => x.url === s.url)) e.sources.push(s);
  }
  e.sectors = [...new Set(e.sectors)]; e.orgs = [...new Set(e.orgs)]; e.region = [...new Set(e.region)];
  if (e.region.includes('global')) e.region = ['global'];
  e.sources = e.sources.slice(0, 5);
  const prev = g.map((r) => oldByKey.get(`${r.date}|${r.title}`)).find(Boolean);
  let id = prev?.id ?? `${e.date}-${slug(e.title).split('-').slice(0, 7).join('-')}`;
  while (ids.has(id)) id += '-b';
  ids.add(id);
  const { _file, _orgs, _tok, _day, ...rest } = e;
  out.push({ id, ...rest, found_by: [...new Set(g.map((r) => r._file.replace('.jsonl', '')))], keys: g.map((r) => `${r.date}|${r.title}`) });
}

const FIXES = join(ROOT, 'research', 'fixes-cyber.json');
if (existsSync(FIXES)) {
  const fx = JSON.parse(await readFile(FIXES, 'utf8'));
  log('\nCORRECTIONS');
  for (const [id, why] of Object.entries(fx.drop ?? {})) {
    const i = out.findIndex((e) => e.id === id);
    if (i < 0) { log(`  drop ${id}: NOT FOUND`); continue; }
    out.splice(i, 1); log(`  dropped ${id}: ${why}`);
  }
  for (const [id, change] of Object.entries(fx.fix ?? {})) {
    const e = out.find((x) => x.id === id);
    if (!e) { log(`  fix ${id}: NOT FOUND`); continue; }
    const { why, ...fields } = change;
    Object.assign(e, fields); log(`  fixed ${id}: ${JSON.stringify(fields)} (${why ?? ''})`);
  }
}

// outage_id must point at a real outage
const outages = existsSync(join(ROOT, 'data', 'events.json')) ? JSON.parse(await readFile(join(ROOT, 'data', 'events.json'), 'utf8')).events : [];
const outageIds = new Set(outages.map((e) => e.id));
for (const e of out) if (e.outage_id && !outageIds.has(e.outage_id)) { log(`  unknown outage_id ${e.outage_id} on ${e.id}; cleared`); e.outage_id = null; }

out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.severity - a.severity));
await writeFile(OUT, JSON.stringify({
  reviewed: reviewedArg ?? old.reviewed ?? new Date().toISOString().slice(0, 10),
  about: 'CURSD cyber-event catalog: major cyberattacks, compromises and mass exploitation that caused or could have caused disruption, 2006 to the review date. See https://cursd.karazajac.io/method/.',
  count: out.length, events: out,
}, null, 1) + '\n');
await writeFile(REPORT, report.join('\n') + '\n');
const per = {};
for (const e of out) per[e.date.slice(0, 4)] = (per[e.date.slice(0, 4)] ?? 0) + 1;
console.log(`${records.length} research records -> ${out.length} cyber events`);
console.log('per year', JSON.stringify(per));
