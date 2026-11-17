import { series } from '../../../lib/data.js';
export function getStaticPaths() {
  return Object.values(series).map((s) => ({ params: { id: s.id }, props: { s } }));
}
export const GET = ({ props }) => new Response(JSON.stringify(props.s, null, 1) + '\n', { headers: { 'content-type': 'application/json' } });
