import { events, reviewed } from '../../lib/data.js';
export const GET = () =>
  new Response(JSON.stringify({ reviewed, count: events.length, source: 'https://cursd.karazajac.io/', events }, null, 1) + '\n', {
    headers: { 'content-type': 'application/json' },
  });
