// Formatting helpers shared by pages and components.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const url = (p) => p; // the site lives at the domain root

export function fmtDate(iso, { long = false, year = true } = {}) {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  const mon = (long ? MONTHS_LONG : MONTHS)[m - 1];
  return year ? `${d} ${mon} ${y}` : `${d} ${mon}`;
}
export function fmtMonth(iso) {
  const [y, m] = iso.slice(0, 7).split('-').map(Number);
  return `${MONTHS_LONG[m - 1]} ${y}`;
}
export const fmtInt = (n) => (n == null || Number.isNaN(n) ? '–' : Math.round(n).toLocaleString('en-US'));
export function fmtNum(n, digits = 1) {
  if (n == null || Number.isNaN(n)) return '–';
  const r = Number(n.toFixed(digits));
  return Number.isInteger(r) ? r.toLocaleString('en-US') : r.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
export function fmtCompact(n) {
  if (n == null) return '–';
  if (n >= 1e6) return `${fmtNum(n / 1e6)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}K`;
  return fmtInt(n);
}
export function fmtPct(x, digits = 0) {
  if (x == null || Number.isNaN(x)) return '–';
  const v = x * 100;
  if (v > 0 && v < 1 && digits === 0) return '<1%';
  return `${v.toFixed(digits)}%`;
}
export function fmtDuration(h) {
  if (h == null) return '';
  if (h < 1) return `${Math.max(1, Math.round(h * 60))} min`;
  if (h < 48) return `${fmtNum(h, h < 10 ? 1 : 0)} h`;
  return `${fmtNum(h / 24, h < 240 ? 1 : 0)} days`;
}
export const SEVERITY = {
  2: { label: 'Moderate', short: 'Sev 2' },
  3: { label: 'Significant', short: 'Sev 3' },
  4: { label: 'Major', short: 'Sev 4' },
  5: { label: 'Severe', short: 'Sev 5' },
};
export const CAUSE = {
  change: 'Bad update or config change',
  software: 'Software bug',
  hardware: 'Hardware or facility failure',
  network: 'Network failure',
  capacity: 'Overload',
  cyberattack: 'Cyberattack',
  power: 'Power loss',
  unknown: 'Not stated',
};
export const REGION_NAMES = { global: 'Worldwide', US: 'United States', GB: 'United Kingdom', UK: 'United Kingdom', CA: 'Canada', AU: 'Australia', JP: 'Japan', DE: 'Germany', FR: 'France', IE: 'Ireland', SG: 'Singapore', NZ: 'New Zealand', IN: 'India', NL: 'Netherlands', BE: 'Belgium', KR: 'South Korea', ES: 'Spain', IT: 'Italy', SE: 'Sweden', NO: 'Norway', DK: 'Denmark', CH: 'Switzerland', AT: 'Austria', BR: 'Brazil', MX: 'Mexico', ZA: 'South Africa' };
export const fmtRegion = (list) => (list ?? []).map((r) => REGION_NAMES[r] ?? r).join(', ');
export const plural = (n, one, many = `${one}s`) => `${fmtInt(n)} ${n === 1 ? one : many}`;
