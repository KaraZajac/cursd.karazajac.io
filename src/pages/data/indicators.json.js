import { events, sectors, reviewed, services, statusAsOf } from '../../lib/data.js';
import { assessEvents, assessStatus } from '../../lib/analysis.js';
const slim = (a) => ({
  window_days: a.W, from: a.from, to: a.asOf, score: a.score, significant_outages: a.count, level: a.level?.id ?? null,
  share_of_baseline_windows_at_least_as_high: a.exceed, percentile: a.percentile, thresholds: a.thresholds,
  baseline: a.baseline, last_as_high: a.lastAsHigh, highest_since_2016: a.highestSinceStart,
  events: a.events?.map((e) => e.id),
});
export const GET = () => {
  const out = {
    as_of: reviewed,
    method: 'https://cursd.karazajac.io/method/',
    all: { d30: slim(assessEvents(events, { asOf: reviewed, W: 30 })), d90: slim(assessEvents(events, { asOf: reviewed, W: 90 })) },
    sectors: Object.fromEntries(sectors.map((s) => [s.id, {
      d30: slim(assessEvents(events, { asOf: reviewed, W: 30, sector: s.id })),
      d90: slim(assessEvents(events, { asOf: reviewed, W: 90, sector: s.id })),
    }])),
    status_pages: {
      as_of: statusAsOf,
      services: Object.fromEntries(services.map((svc) => {
        const a = assessStatus(svc, { asOf: statusAsOf, W: 90 });
        return [svc.id, a.tooShort ? { too_short: true } : a.stale ? { not_posting_since: a.lastPost } : slim(a)];
      })),
    },
  };
  return new Response(JSON.stringify(out, null, 1) + '\n', { headers: { 'content-type': 'application/json' } });
};
