# finance sector notes (work in progress)

## Method and constraints
- WebSearch budget is shared across all sector agents (200 calls, refilling ~100/h) and ran dry
  early, so much of the sweep relied on fetching pages already seen in search results and on
  Wikipedia topic pages. Where a record cites a URL taken from a fetched Wikipedia page's
  reference list (not from a search result or a successful fetch of that URL), it is noted below.

## Severity calibration used (finance)
- 4: national payment rail / card network / central-bank system down or badly degraded 2+ h;
  a major market (G20-scale exchange or CME) halted 2+ h; a major bank failing across channels
  incl. payments for 1+ days with national headlines (TSB 2018, Barclays 2025); a payment
  processor's whole platform down for most of a day (Square 2023).
- 3: a large bank's app/online banking down for hours to a day (brief's example); payment app or
  broker down 1+ h; ransomware shutdown of a sizeable financial firm; regional multi-bank outages
  lasting many hours; smaller national exchanges halted.
- 2: short (<1 h) or partial outages of major services; small institutions' long outages.

## Cross-sector records
- 2026-10-20 Google Cloud europe-west2 power event: recorded here with sector "cloud" because the
  task named it; the cloud file will likely hold the same event (dedupe on date + Google).

## Pending / held back
- E*Trade 2017-11-09 trading outage (Fortune only; needs a second outlet).
- Scotiabank 2025-05-21 (~45 min, CP24 only).
- Lloyds group 2026-03-12 software glitch showed other customers' transactions (data exposure,
  not downtime): excluded.
