# finance sector notes (work in progress; updated as the sweep continues)

## Method and constraints
- The WebSearch budget is shared by all sector agents (200 calls, refilling ~100/h) and was exhausted
  early and repeatedly; roughly one search in three or four went through. To keep going I used:
  - pages already seen in search results (fetched for details);
  - Wikipedia topic pages (fetched) for older well-documented events (TSB, TSE, TARGET2, Travelex,
    NZX, DBS, Patelco, ION, Tesco Bank, Mizuho via FSA);
  - topic/tag listing pages on fetchable outlets: The Register `Tag/Outage`, `Tag/Banking`,
    `Tag/Payments`; CBS News `tag/<bank>` pages. These gave 2016-2026 US/UK incidents with URLs.
- Many outlets refuse automated fetches (Reuters, BBC, Guardian, Bloomberg, Finextra, CBC, Japan
  Times). Some records cite URLs of those outlets that appeared in search results or in the reference
  list of a fetched Wikipedia page (TSB, TSE, Travelex, NZX, DBS, Patelco, ION, Tesco Bank, TARGET2,
  Robinhood). Those reference URLs were not individually fetched.

## Severity calibration used (finance)
- 4: national payment rail / card network / central-bank system down or badly degraded 2+ h
  (Visa Europe 2018, TARGET2 2020, Fed 2021, Zengin 2023); a major market halted 2+ h (ASX 2016,
  TSE 2020, Euronext 2020, BMV 2020, CME 2025); a major bank failing across channels incl. payments,
  ATMs or cards for most of a day or longer with national headlines (TSB 2018, Wells Fargo 2019,
  Mizuho 2021-02, DBS/Citi 2023-10, Capital One/FIS 2025, Barclays 2025); a payment processor's whole
  platform down for most of a day (Square 2023).
- 3: a large bank's app/online banking down for hours to a day (the brief's example); payment app or
  broker down 1+ h; ransomware shutdown of a sizeable financial firm; regional multi-bank outages
  lasting many hours; smaller national exchanges halted (NZX 2020).
- 2: short (<1 h) or partial outages of major services; small institutions' long outages.
- No finance-primary event reached 5. The biggest finance disruptions (Rogers/Interac 2022,
  CrowdStrike 2024, AWS 2025) belong to telecom/cloud.

## Cross-sector records
- 2026-10-20 Google Cloud europe-west2 power event: recorded here with sector "cloud" because the
  task named it; the cloud file will probably hold the same event (dedupe on date + Google).
- Not recorded here (other sectors' primary events with big finance impact): Dyn DDoS 2016-10-21
  (PayPal), AWS S3 2017-02-28, Akamai 2021-06-17 and 2021-07-22 (Australian banks), Fastly 2021,
  Rogers 2022-07-08 (Interac), Optus 2023-11-08 (EFTPOS), CrowdStrike 2024-07-19, AWS 2025-10-20
  (Venmo, Coinbase, Lloyds), Cloudflare 2025-11-18, NotPetya 2017-06-27 (Ukrainian banks).

## Excluded / held back
- Lloyds group 2026-03-12 glitch showing other customers' transactions: data exposure, not downtime.
- Scotiabank 2025-05-21 (~45 min, one source); TSB business banking 2019-02-04 (business customers
  only, one source); Wells Fargo 2023-08-03 missing deposits (~100 reports, "limited number").
- Westpac NZ 2020-05 network outage: page fetched without body, details unverifiable.
- Interactive Brokers 2026-08-05 (fraction of a percent of clients, <1 h); Vanguard 2026-11-11
  (no confirmed outage); BSE 2026-11-11 (20-minute data delay).
