#!/usr/bin/env node
// Keep the weekly ThousandEyes counts in data/context.json up to date.
//
//   node scripts/collect-weekly.mjs            add the weeks that are missing
//   node scripts/collect-weekly.mjs --check    write nothing; compare every week of this year's
//                                              article with what data/context.json has
//
// Network World prints ThousandEyes' weekly number of network outages in one long article per
// year, a section for each week. A run reads this year's article and adds the weeks the four
// thousandeyes-weekly-* series do not have yet. Weeks already there are never changed. In
// January the new year's article is found through the link that the old one gets.

import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'context.json');
const UA = 'CURSD outage research (https://cursd.karazajac.io)';
const ARTICLE = /https:\/\/www\.networkworld\.com\/article\/\d+\/(\d{4})-(?:global-)?network-outage-report[a-z-]*\.html/g;
const check = process.argv.includes('--check');

async function getText(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: 'text/html' }, signal: AbortSignal.timeout(60_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      if (attempt === 3) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 4000 * attempt));
    }
  }
}

const ENTITIES = { nbsp: ' ', amp: '&', quot: '"', ndash: '-', mdash: '-', rsquo: "'", lsquo: "'" };
const paragraphs = (html) => html
  .replace(/<(script|style)\b.*?<\/\1>/gs, '')
  .replace(/<\/(p|h\d|li|div)>/g, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&([a-z]+);/g, (m, name) => ENTITIES[name] ?? m)
  .replace(/[\u2013\u2014]/g, '-')
  .split('\n')
  .map((l) => l.replace(/\s+/g, ' ').trim())
  .filter(Boolean);

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const number = (s) => Number(s.replaceAll(',', ''));
// "rose from 91 to 107", "decreased from 71 last week to 64", "remained unchanged at 91 outages",
// "remained the same as the week prior, recording 40 outages": the last number is this week's.
function thisWeek(sentence) {
  const m = sentence.match(/\bfrom [\d,]+(?: last week)? to (?:down )?(\d[\d,]*)/) ?? sentence.match(/\b(?:unchanged at|recording) (\d[\d,]*)/);
  return m ? number(m[1]) : null;
}

/** Every week of one article: { period: 'YYYY-MM-DD' (its Monday), global, us, isp, cloud } */
function parse(html, year) {
  const weeks = [];
  for (const line of paragraphs(html)) {
    const lead = line.match(/^ThousandEyes reported (\d[\d,]*) global network outage events\b.*?\bweek of ([A-Z][a-z]+)\.? (\d{1,2})(?:, (\d{4}))?/);
    if (lead) {
      const month = MONTHS.indexOf(lead[2].slice(0, 3).toLowerCase());
      let day = new Date(Date.UTC(Number(lead[4] ?? year), month, Number(lead[3])));
      if (month < 0) day = new Date(NaN);
      // The first week of January can start in December of the year before.
      else if (!lead[4] && day > new Date()) day = new Date(Date.UTC(year - 1, month, Number(lead[3])));
      const us = line.match(/Specific to the U\.S\., there were (\d[\d,]*) outages/);
      const period = Number.isNaN(day.getTime()) ? null : day.toISOString().slice(0, 10);
      // Weeks run from Monday to Sunday; anything else is a slip in the text or in this parser.
      if (!period || day.getUTCDay() !== 1) { console.warn(`  skipped, not a Monday: "${line.slice(0, 40)} ... week of ${lead[2]} ${lead[3]}"`); weeks.push({}); continue; }
      weeks.push({ period, global: number(lead[1]), us: us ? number(us[1]) : null });
    } else if (weeks.length) {
      const m = line.match(/^(ISP|Public cloud network) outages: ?(Globally, [^.]*)/);
      if (m) weeks.at(-1)[m[1] === 'ISP' ? 'isp' : 'cloud'] ??= thisWeek(m[2]);
    }
  }
  return weeks.filter((w) => w.period);
}

const context = JSON.parse(await readFile(FILE, 'utf8'));
const SERIES = { global: 'thousandeyes-weekly-global-outages', us: 'thousandeyes-weekly-us-outages', isp: 'thousandeyes-weekly-global-isp-outages', cloud: 'thousandeyes-weekly-global-cloud-outages' };
const series = Object.fromEntries(Object.entries(SERIES).map(([k, id]) => [k, context.find((s) => s.id === id)]));

// Start from the newest article we know and follow its link to a newer one, if there is one.
let url = series.global.values.map((v) => v.url).filter(Boolean).sort((a, b) => yearOf(a) - yearOf(b)).at(-1);
function yearOf(u) { return Number([...u.matchAll(ARTICLE)][0]?.[1] ?? 0); }
let html = await getText(url);
const pages = [[url, html]];
const newer = [...html.matchAll(ARTICLE)].map((m) => m[0]).find((u) => yearOf(u) > yearOf(url));
if (newer) pages.push([newer, await getText(newer)]);

let added = 0, wrong = 0, seen = 0;
for (const [page, text] of pages) {
  const weeks = parse(text, yearOf(page));
  seen += weeks.length;
  for (const w of weeks) for (const [k, s] of Object.entries(series)) {
    if (w[k] == null) continue;
    const old = s.values.find((v) => v.period === w.period);
    if (old) {
      if (check && old.value !== w[k]) { wrong++; console.log(`  ${s.id} ${w.period}: have ${old.value}, the article says ${w[k]}`); }
      continue;
    }
    added++;
    s.values.push({ period: w.period, value: w[k], url: page });
    if (check) console.log(`  ${s.id} ${w.period}: ${w[k]} is new`);
  }
}
if (!seen) throw new Error(`no weekly figures found in ${pages.map((p) => p[0]).join(', ')}; has the article changed?`);
for (const s of Object.values(series)) s.values.sort((a, b) => (a.period < b.period ? -1 : 1));
if (added && !check) {
  for (const s of Object.values(series)) s.url = s.values.at(-1).url;
  await writeFile(FILE, JSON.stringify(context, null, 1) + '\n');
}
const last = series.global.values.at(-1);
const days = Math.round((Date.now() - Date.parse(last.period)) / 864e5);
console.log(`weekly      ${seen} weeks in the article, ${added} new figures${check ? `, ${wrong} different (nothing written)` : ''}; latest week ${last.period} = ${last.value}`);
// A report comes out in the week after; a gap of a month means the source has stopped or moved.
if (days > 31) console.warn(`weekly      WARNING: the latest week began ${days} days ago`);
