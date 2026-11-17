import { cyber } from '../../lib/data.js';
const COLS = ['id', 'date', 'title', 'kind', 'disruption', 'severity', 'sectors', 'orgs', 'actor', 'actor_type', 'region', 'duration_h', 'outage_id', 'impact', 'summary', 'source_1', 'source_2', 'source_3'];
const cell = (v) => {
  if (v == null) return '';
  const s = Array.isArray(v) ? v.join('; ') : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const GET = () => {
  const lines = [COLS.join(',')];
  for (const e of cyber) {
    const src = e.sources.map((s) => s.url);
    lines.push(COLS.map((c) => (c.startsWith('source_') ? cell(src[Number(c.slice(7)) - 1]) : cell(e[c]))).join(','));
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8' } });
};
