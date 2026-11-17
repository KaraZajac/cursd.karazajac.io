// Everything the pages read, loaded once at build time from ./data.
import catalog from '../../data/events.json';
import sectorList from '../../data/sectors.json';
import serviceList from '../../data/status/services.json';

const statusFiles = import.meta.glob('../../data/status/*.json', { eager: true, import: 'default' });
const feedFiles = import.meta.glob('../../data/feeds/*.json', { eager: true, import: 'default' });
const contextFiles = import.meta.glob('../../data/context.json', { eager: true, import: 'default' });

export const reviewed = catalog.reviewed;
export const events = [...catalog.events].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.severity - a.severity));
export const sectors = sectorList;
export const sectorById = Object.fromEntries(sectorList.map((s) => [s.id, s]));

export const services = serviceList
  .map((s) => statusFiles[`../../data/status/${s.id}.json`])
  .filter((s) => s && Array.isArray(s.incidents));
export const feeds = Object.values(feedFiles);
export const context = Object.values(contextFiles)[0] ?? [];

const stampFiles = import.meta.glob('../../data/collected.json', { eager: true, import: 'default' });
const stamp = Object.values(stampFiles)[0] ?? {};
/** The day the status pages were last read; their 90-day windows end here. */
export const statusAsOf = stamp.status_pages ?? reviewed;

import { execSync } from 'node:child_process';
let commit = process.env.CURSD_COMMIT || '';
if (!commit) {
  try { commit = execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { commit = 'local'; }
}

export function buildInfo() {
  return {
    commit,
    built: new Date().toISOString(),
    reviewed,
    events: events.length,
  };
}
