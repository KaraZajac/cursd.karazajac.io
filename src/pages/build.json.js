import { buildInfo } from '../lib/data.js';
export const GET = () => new Response(JSON.stringify(buildInfo()) + '\n', { headers: { 'content-type': 'application/json' } });
