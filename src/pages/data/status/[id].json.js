import { services } from '../../../lib/data.js';
export function getStaticPaths() {
  return services.map((s) => ({ params: { id: s.id }, props: { svc: s } }));
}
export const GET = ({ props }) => new Response(JSON.stringify(props.svc, null, 1) + '\n', { headers: { 'content-type': 'application/json' } });
