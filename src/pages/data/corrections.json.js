// Every correction made after research, with its reason (research/fixes*.json).
import outages from '../../../research/fixes.json';
const cyberFiles = import.meta.glob('../../../research/fixes-cyber.json', { eager: true, import: 'default' });
const cyber = Object.values(cyberFiles)[0] ?? {};
export const GET = () =>
  new Response(JSON.stringify({ about: 'Corrections applied to the CURSD catalogs after research and verification. Each entry gives the changed fields and why.', outages, cyber }, null, 1) + '\n', {
    headers: { 'content-type': 'application/json' },
  });
