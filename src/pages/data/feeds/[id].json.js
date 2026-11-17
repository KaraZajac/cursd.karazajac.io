import { feeds } from '../../../lib/data.js';
export function getStaticPaths() {
  return feeds.map((f) => ({ params: { id: f.id }, props: { feed: f } }));
}
export const GET = ({ props }) => new Response(JSON.stringify(props.feed, null, 1) + '\n', { headers: { 'content-type': 'application/json' } });
