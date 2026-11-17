import { cyber, cyberReviewed } from '../../lib/data.js';
const strip = ({ sector, also, ...e }) => e; // sector/also are internal views of `sectors`
export const GET = () =>
  new Response(JSON.stringify({ reviewed: cyberReviewed, count: cyber.length, source: 'https://cursd.karazajac.io/cyber/', events: cyber.map(strip) }, null, 1) + '\n', {
    headers: { 'content-type': 'application/json' },
  });
