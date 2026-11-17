import brief from '../../../research/BRIEF.md?raw';
export const GET = () => new Response(brief, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
