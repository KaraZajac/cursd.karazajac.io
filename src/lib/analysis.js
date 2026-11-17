// The CURSD indicators. Everything here is plain arithmetic over the catalog and the
// status-page histories, run at build time; the method page explains it in prose.
//
// Outage score: each outage in a window adds points by severity. Severity 3 adds 1,
// severity 4 adds 3, severity 5 adds 9 (each level counts about three times the one
// below). Severity 2 is recorded but adds nothing: small outages are much easier to find
// for recent years than for 2016, so counting them would build a false trend.
//
// Level: the current window's score is compared with every window of the same length
// in the previous five years (one window ending on each day, none overlapping the
// current one). The share of those windows that scored at least as much decides it:
//   more than 25%   Normal     (business as usual)
//   25% or less     Elevated
//   5% or less      High
//   1% or less      Abnormal
// A window with no scored outages is always Normal.

export const WEIGHT = { 2: 0, 3: 1, 4: 3, 5: 9 };
export const CUTS = { elevated: 0.25, high: 0.05, abnormal: 0.01 };
export const LEVELS = {
  normal: { id: 'normal', label: 'Normal', rank: 0, icon: '●', says: 'business as usual' },
  elevated: { id: 'elevated', label: 'Elevated', rank: 1, icon: '▲', says: 'busier than usual' },
  high: { id: 'high', label: 'High', rank: 2, icon: '◆', says: 'rare' },
  abnormal: { id: 'abnormal', label: 'Abnormal', rank: 3, icon: '■', says: 'exceptional' },
};
export const START = '2016-01-01';
const YEAR = 365.25;

export const toDay = (iso) => Math.floor(Date.parse(String(iso).slice(0, 10) + 'T00:00:00Z') / 864e5);
export const fromDay = (d) => new Date(d * 864e5).toISOString().slice(0, 10);
export const inSector = (e, s) => !s || e.sector === s || (e.also ?? []).includes(s);
export const weightOf = (e) => WEIGHT[e.severity] ?? 0;

function dailyArray(items, day0, day1, dayOf, value) {
  const arr = new Float64Array(day1 - day0 + 1);
  for (const it of items) {
    const d = dayOf(it);
    if (d >= day0 && d <= day1) arr[d - day0] += value(it);
  }
  return arr;
}

// out[i] = sum of arr[i-W+1 .. i]; windows that would start before arr[0] are NaN.
function rolling(arr, W) {
  const out = new Float64Array(arr.length).fill(NaN);
  let s = 0;
  for (let i = 0; i < arr.length; i++) {
    s += arr[i];
    if (i >= W) s -= arr[i - W];
    if (i >= W - 1) out[i] = Math.round(s * 1e6) / 1e6;
  }
  return out;
}

const quantile = (sorted, q) => {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
};

// Smallest score that no more than `share` of the baseline windows reach.
function threshold(sortedAsc, share) {
  const n = sortedAsc.length;
  const values = [...new Set(sortedAsc)];
  for (const v of values) {
    let ge = 0;
    for (let i = n - 1; i >= 0 && sortedAsc[i] >= v; i--) ge++;
    if (v > 0 && ge / n <= share) return v;
  }
  return sortedAsc[n - 1] + 1;
}

export function levelFor(score, exceed) {
  if (!(score > 0)) return LEVELS.normal;
  if (exceed <= CUTS.abnormal) return LEVELS.abnormal;
  if (exceed <= CUTS.high) return LEVELS.high;
  if (exceed <= CUTS.elevated) return LEVELS.elevated;
  return LEVELS.normal;
}

/**
 * Assess one window of a day-indexed series against the windows before it.
 * items: things with a day; value(item): points; count(item): 1 if it counts as an event.
 */
function assessSeries(items, { asOf, W, years, start, dayOf, value, count }) {
  const day1 = toDay(asOf);
  const day0 = toDay(start);
  const pts = rolling(dailyArray(items, day0, day1, dayOf, value), W);
  const cnt = rolling(dailyArray(items, day0, day1, dayOf, count), W);
  const last = pts.length - 1;
  const score = pts[last];
  const n = cnt[last];
  const bEnd = last - W; // the last baseline window ends the day before the current one starts
  const bStart = Math.max(W - 1, last - Math.round(years * YEAR));
  const base = [], baseN = [];
  for (let i = bStart; i <= bEnd; i++) { base.push(pts[i]); baseN.push(cnt[i]); }
  const sorted = [...base].sort((a, b) => a - b);
  const sortedN = [...baseN].sort((a, b) => a - b);
  const m = base.length;
  let ge = 0, lt = 0, eq = 0;
  for (const x of base) {
    if (x >= score - 1e-9) ge++;
    if (x < score - 1e-9) lt++;
    if (Math.abs(x - score) <= 1e-9) eq++;
  }
  const exceed = m ? ge / m : NaN;
  // When was a window (not overlapping this one) last at least this bad?
  let lastAsHigh = null;
  if (score > 0) for (let i = bEnd; i >= W - 1; i--) if (pts[i] >= score - 1e-9) { lastAsHigh = fromDay(day0 + i); break; }
  let peak = 0;
  for (let i = W - 1; i <= bEnd; i++) if (pts[i] > peak) peak = pts[i];
  return {
    asOf, W, from: fromDay(day1 - W + 1), score, count: n,
    baseline: {
      from: fromDay(day0 + bStart - W + 1), to: fromDay(day0 + bEnd), windows: m,
      mean: m ? base.reduce((a, b) => a + b, 0) / m : NaN, median: quantile(sorted, 0.5),
      p75: quantile(sorted, 0.75), p95: quantile(sorted, 0.95), p99: quantile(sorted, 0.99), max: sorted[m - 1] ?? NaN,
      countMedian: quantile(sortedN, 0.5), countMean: m ? baseN.reduce((a, b) => a + b, 0) / m : NaN,
    },
    thresholds: m ? { elevated: threshold(sorted, CUTS.elevated), high: threshold(sorted, CUTS.high), abnormal: threshold(sorted, CUTS.abnormal) } : null,
    exceed, percentile: m ? (lt + 0.5 * eq) / m : NaN,
    level: m ? levelFor(score, exceed) : null,
    lastAsHigh, peakSinceStart: peak, highestSinceStart: score > 0 && score > peak,
  };
}

/** Assess the catalog for one sector (or all, sector = null) over the last W days. */
export function assessEvents(events, { asOf, W = 30, years = 5, sector = null, start = START }) {
  const sel = events.filter((e) => inSector(e, sector));
  const res = assessSeries(sel, {
    asOf, W, years, start, dayOf: (e) => toDay(e.date), value: weightOf, count: (e) => (e.severity >= 3 ? 1 : 0),
  });
  const from = res.from;
  res.events = sel.filter((e) => e.date >= from && e.date <= asOf).sort((a, b) => (a.date < b.date ? 1 : -1));
  res.sector = sector;
  return res;
}

/** Status-page incidents: major and critical incidents are one point each. */
export function assessStatus(svc, { asOf, W = 90, years = 5 }) {
  const first = [svc.first_incident, START].filter(Boolean).sort().at(-1);
  const incidents = svc.incidents.filter((i) => i.impact === 'major' || i.impact === 'critical');
  const historyYears = (toDay(asOf) - toDay(first)) / YEAR;
  if (historyYears < 1.5) return { id: svc.id, tooShort: true, historyYears };
  // A page that has posted nothing at all for a year has stopped being used; its quiet
  // last 90 days say nothing about the company's reliability.
  const lastPost = svc.incidents.reduce((m, i) => (i.start > m ? i.start : m), '').slice(0, 10);
  if (!lastPost || toDay(asOf) - toDay(lastPost) > 365) return { id: svc.id, stale: true, lastPost, historyYears };
  const res = assessSeries(incidents, {
    asOf, W, years, start: first, dayOf: (i) => toDay(i.start), value: () => 1, count: () => 1,
  });
  res.id = svc.id;
  res.historyYears = historyYears;
  return res;
}

/**
 * Weekly samples of the rolling score, for charts: in each week, the day whose window
 * scored highest (so no spike is lost), with that window's event count.
 */
export function rollingSeries(items, { asOf, W, start = START, dayOf, value, count = () => 1, step = 7 }) {
  const day0 = toDay(start), day1 = toDay(asOf);
  const pts = rolling(dailyArray(items, day0, day1, dayOf, value), W);
  const cnt = rolling(dailyArray(items, day0, day1, dayOf, count), W);
  const out = [];
  // align buckets so the last one ends on asOf
  for (let end = pts.length - 1; end >= W - 1; end -= step) {
    let best = -1, at = end;
    for (let i = end; i > end - step && i >= W - 1; i--) if (pts[i] > best) { best = pts[i]; at = i; }
    out.push({ day: day0 + at, v: best, n: cnt[at] });
  }
  return out.reverse();
}
export const eventSeries = (events, { asOf, W, sector = null, start = START }) =>
  rollingSeries(events.filter((e) => inSector(e, sector)), {
    asOf, W, start, dayOf: (e) => toDay(e.date), value: weightOf, count: (e) => (e.severity >= 3 ? 1 : 0),
  });
export const statusSeries = (svc, { asOf, W }) => {
  const first = [svc.first_incident, START].filter(Boolean).sort().at(-1);
  return rollingSeries(svc.incidents.filter((i) => i.impact === 'major' || i.impact === 'critical'), {
    asOf, W, start: first, dayOf: (i) => toDay(i.start), value: () => 1,
  });
};

/** Outages per year by severity, with this year's pace. */
export function annual(events, { asOf, sector = null, from = 2016 }) {
  const year1 = Number(asOf.slice(0, 4));
  const rows = [];
  for (let y = from; y <= year1; y++) rows.push({ year: y, s2: 0, s3: 0, s4: 0, s5: 0, score: 0, list: [] });
  for (const e of events) {
    if (!inSector(e, sector) || e.date > asOf) continue;
    const r = rows[Number(e.date.slice(0, 4)) - from];
    if (!r) continue;
    r[`s${e.severity}`]++;
    r.score += weightOf(e);
  }
  const last = rows.at(-1);
  const daysIn = toDay(asOf) - toDay(`${year1}-01-01`) + 1;
  const daysYear = toDay(`${year1 + 1}-01-01`) - toDay(`${year1}-01-01`);
  last.partial = daysIn < daysYear;
  last.fraction = daysIn / daysYear;
  for (const r of rows) r.significant = r.s3 + r.s4 + r.s5;
  return rows;
}

/**
 * Log-linear Poisson trend over full years (quasi-Poisson interval). Returns the yearly
 * change as a fraction, e.g. 0.08 = +8% a year.
 */
export function poissonTrend(rows) {
  const xs = rows.map((r) => r.year - rows[0].year), ys = rows.map((r) => r.significant);
  if (ys.reduce((a, b) => a + b, 0) < 8) return null;
  let b0 = Math.log(Math.max(0.5, ys.reduce((a, b) => a + b, 0) / ys.length)), b1 = 0;
  for (let it = 0; it < 50; it++) {
    let s00 = 0, s01 = 0, s11 = 0, g0 = 0, g1 = 0;
    for (let i = 0; i < xs.length; i++) {
      const mu = Math.exp(b0 + b1 * xs[i]);
      s00 += mu; s01 += mu * xs[i]; s11 += mu * xs[i] * xs[i];
      g0 += ys[i] - mu; g1 += (ys[i] - mu) * xs[i];
    }
    const det = s00 * s11 - s01 * s01;
    const d0 = (s11 * g0 - s01 * g1) / det, d1 = (s00 * g1 - s01 * g0) / det;
    b0 += d0; b1 += d1;
    if (Math.abs(d0) + Math.abs(d1) < 1e-10) break;
  }
  let s00 = 0, s01 = 0, s11 = 0, chi = 0;
  for (let i = 0; i < xs.length; i++) {
    const mu = Math.exp(b0 + b1 * xs[i]);
    s00 += mu; s01 += mu * xs[i]; s11 += mu * xs[i] * xs[i];
    chi += (ys[i] - mu) ** 2 / mu;
  }
  const disp = Math.max(1, chi / (xs.length - 2));
  const se = Math.sqrt((s00 / (s00 * s11 - s01 * s01)) * disp);
  return { change: Math.exp(b1) - 1, low: Math.exp(b1 - 1.96 * se) - 1, high: Math.exp(b1 + 1.96 * se) - 1, dispersion: disp, years: [rows[0].year, rows.at(-1).year] };
}

/** Incidents per quarter for one status page. */
export function quarterly(svc, { asOf }) {
  const first = [svc.first_incident, START].filter(Boolean).sort().at(-1);
  const q = (iso) => `${iso.slice(0, 4)}-Q${Math.floor((Number(iso.slice(5, 7)) - 1) / 3) + 1}`;
  const out = new Map();
  const y0 = Number(first.slice(0, 4)), q0 = Math.floor((Number(first.slice(5, 7)) - 1) / 3);
  const y1 = Number(asOf.slice(0, 4)), q1 = Math.floor((Number(asOf.slice(5, 7)) - 1) / 3);
  for (let y = y0, k = q0; y < y1 || (y === y1 && k <= q1); k === 3 ? (y++, (k = 0)) : k++) out.set(`${y}-Q${k + 1}`, { q: `${y}-Q${k + 1}`, minor: 0, major: 0, critical: 0 });
  for (const i of svc.incidents) {
    if (i.start.slice(0, 10) < first || i.start.slice(0, 10) > asOf) continue;
    const r = out.get(q(i.start));
    if (r) r[i.impact]++;
  }
  const rows = [...out.values()];
  const last = rows.at(-1);
  if (last) {
    const qStart = toDay(`${y1}-${String(q1 * 3 + 1).padStart(2, '0')}-01`);
    const qEnd = q1 === 3 ? toDay(`${y1 + 1}-01-01`) : toDay(`${y1}-${String(q1 * 3 + 4).padStart(2, '0')}-01`);
    last.partial = toDay(asOf) + 1 < qEnd;
    last.fraction = (toDay(asOf) - qStart + 1) / (qEnd - qStart);
  }
  return rows;
}

/** Group outages by organisation (first-listed org leads), for "who fails most" lists. */
export function byOrg(events, { minSeverity = 3, top = 12 } = {}) {
  const m = new Map();
  for (const e of events) {
    if (e.severity < minSeverity) continue;
    for (const o of new Set(e.orgs)) {
      const r = m.get(o) ?? { org: o, n: 0, score: 0 };
      r.n++; r.score += weightOf(e);
      m.set(o, r);
    }
  }
  return [...m.values()].sort((a, b) => b.n - a.n || b.score - a.score).slice(0, top);
}

/** The latest week of a weekly series against the 52 weeks before it. */
export function latestWeek(series) {
  if (!series || series.values.length < 20) return null;
  const vals = [...series.values].sort((a, b) => (a.period < b.period ? -1 : 1));
  const last = vals.at(-1);
  const prev = vals.slice(-53, -1);
  const exceed = prev.filter((v) => v.value >= last.value).length / prev.length;
  const sorted = prev.map((v) => v.value).sort((a, b) => a - b);
  return { last, prev, exceed, median: sorted[Math.floor(sorted.length / 2)], level: levelFor(last.value, exceed) };
}

/**
 * How many status pages are above their usual rate, against chance. Each page's Elevated
 * bar is set so that at most a quarter of its own past windows reach it, so in an ordinary
 * period about one page in four is Elevated or higher by chance alone.
 */
export function statusBreadth(assessments) {
  const judged = assessments.filter((a) => a && !a.tooShort && !a.stale && a.level);
  const n = judged.length;
  const k = judged.filter((a) => a.level.rank >= 1).length;
  const p = 0.25;
  // P(X >= k) for X ~ Binomial(n, p)
  let tail = 0;
  const lgamma = (z) => { let s = 0; for (let i = 2; i < z; i++) s += Math.log(i); return s; }; // log((z-1)!)
  const logC = (a, b) => lgamma(a + 1) - lgamma(b + 1) - lgamma(a - b + 1);
  for (let i = k; i <= n; i++) tail += Math.exp(logC(n, i) + i * Math.log(p) + (n - i) * Math.log(1 - p));
  return { n, k, expected: n * p, tail, level: levelFor(k > n * p ? 1 : 0, tail) };
}

/**
 * A monthly series: the last complete month against the 60 complete months before it
 * (or as many as exist, at least 24). Returns null when there is too little history.
 */
export function latestMonth(series, { months = 60, min = 24 } = {}) {
  if (!series?.values?.length) return null;
  const vals = series.values.filter((v) => v.period < (series.partial_month ?? '9999'));
  if (vals.length < min + 1) return null;
  const last = vals.at(-1);
  const prev = vals.slice(-(months + 1), -1);
  const exceed = prev.filter((v) => v.value >= last.value).length / prev.length;
  const sorted = prev.map((v) => v.value).sort((a, b) => a - b);
  const current = series.values.find((v) => v.period === series.partial_month) ?? null;
  return { last, prev, exceed, median: sorted[Math.floor(sorted.length / 2)], level: levelFor(last.value, exceed), current };
}
