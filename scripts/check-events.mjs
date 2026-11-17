#!/usr/bin/env node
// Check data/events.json before a build: the build fails on a broken record rather than
// publishing it. Run: node scripts/check-events.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const cat = JSON.parse(readFileSync(join(ROOT, 'data', 'events.json'), 'utf8'));
const sectors = new Set(JSON.parse(readFileSync(join(ROOT, 'data', 'sectors.json'), 'utf8')).map((s) => s.id));
const CAUSES = new Set(['change', 'software', 'hardware', 'network', 'capacity', 'cyberattack', 'power', 'unknown']);
const errors = [];
const ids = new Set();
if (!/^\d{4}-\d{2}-\d{2}$/.test(cat.reviewed ?? '')) errors.push(`reviewed date "${cat.reviewed}" is not YYYY-MM-DD`);
for (const e of cat.events ?? []) {
  const where = `${e.id ?? '(no id)'}`;
  const bad = (msg) => errors.push(`${where}: ${msg}`);
  if (!e.id || !/^[a-z0-9-]+$/.test(e.id)) bad('id must be lowercase letters, digits and hyphens');
  if (ids.has(e.id)) bad('duplicate id');
  ids.add(e.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date ?? '') || Number.isNaN(Date.parse(e.date))) bad(`bad date ${e.date}`);
  if (e.date < '2016-01-01' || e.date > cat.reviewed) bad(`date ${e.date} outside 2016-01-01..${cat.reviewed}`);
  if (!sectors.has(e.sector)) bad(`unknown sector ${e.sector}`);
  for (const s of e.also ?? []) if (!sectors.has(s) || s === e.sector) bad(`bad also sector ${s}`);
  if (![2, 3, 4, 5].includes(e.severity)) bad(`severity ${e.severity}`);
  if (!CAUSES.has(e.cause)) bad(`cause ${e.cause}`);
  if (!e.title || e.title.length > 140) bad('title missing or too long');
  if (!Array.isArray(e.orgs) || !e.orgs.length) bad('no orgs');
  if (!Array.isArray(e.sources) || !e.sources.length) bad('no sources');
  for (const s of e.sources ?? []) if (!/^https?:\/\/[^\s]+$/.test(s.url ?? '')) bad(`bad source url ${s.url}`);
  if (e.duration_h != null && !(typeof e.duration_h === 'number' && e.duration_h >= 0)) bad(`duration ${e.duration_h}`);
  if (e.dd_peak != null && !(typeof e.dd_peak === 'number' && e.dd_peak >= 0)) bad(`dd_peak ${e.dd_peak}`);
}
if (errors.length) {
  console.error(`data/events.json: ${errors.length} problem(s)`);
  for (const e of errors.slice(0, 50)) console.error('  ' + e);
  process.exit(1);
}
console.log(`data/events.json: ${cat.events.length} outages OK (reviewed ${cat.reviewed})`);
