import { events } from '../../lib/data.js';
const COLS = ['id', 'date', 'start_utc', 'duration_h', 'title', 'sector', 'also', 'orgs', 'services', 'region', 'cause', 'third_party', 'severity', 'dd_peak', 'impact', 'summary', 'source_1', 'source_2', 'source_3'];
const cell = (v) => {
  if (v == null) return '';
  const s = Array.isArray(v) ? v.join('; ') : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const GET = () => {
  const lines = [COLS.join(',')];
  for (const e of events) {
    const src = e.sources.map((s) => s.url);
    lines.push(COLS.map((c) => (c.startsWith('source_') ? cell(src[Number(c.slice(7)) - 1]) : cell(e[c]))).join(','));
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8' } });
};
