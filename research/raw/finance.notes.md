# finance sector notes

Output: `finance.jsonl` (one JSON object per line). All dates follow the brief: `date` is the UTC
start date when a start time is known (so morning outages in Australia/Japan carry the previous
day's date), otherwise the local date.

## Events per year
| year | total | sev 2 | sev 3 | sev 4 | sev 5 |
|---|---|---|---|---|---|
| 2016 | 7 | 2 | 4 | 1 | 0 |
| 2017 | 5 | 3 | 2 | 0 | 0 |
| 2018 | 11 | 3 | 5 | 3 | 0 |
| 2019 | 6 | 2 | 3 | 1 | 0 |
| 2020 | 11 | 0 | 6 | 5 | 0 |
| 2021 | 7 | 2 | 3 | 2 | 0 |
| 2022 | 4 | 0 | 4 | 0 | 0 |
| 2023 | 13 | 0 | 10 | 3 | 0 |
| 2024 | 11 | 5 | 6 | 0 | 0 |
| 2025 | 9 | 3 | 2 | 4 | 0 |
| 2026 | 15 | 7 | 7 | 1 | 0 |
| all | 99 | 27 | 52 | 20 | 0 |

98 records have sector `finance`; 1 (Google Cloud 2026-10-20) has sector `cloud`.
By first-listed region: US 27, GB 26, AU 25, JP 8, global 4, SG 3, NZ 1, MX 1, FR 1, UA 1, CA 1, IN 1.
The 2026 count (15 by 17 November) is inflated relative to earlier years mostly by severity 2
items found because recent news is easier to search; at severity 3+ the counts are 2016: 5, 2017: 2, 2018: 8, 2019: 4, 2020: 11, 2021: 5, 2022: 4, 2023: 13, 2024: 6, 2025: 6, 2026: 8;
2026 so far (8) is within the 2016-2025 range (2 to 13), though 2017, 2019, 2021 and 2022 are probably undercounted (see gaps).

## Method and constraints (read this before using the counts)
- The WebSearch budget is shared by all sector agents (200 calls, refilling ~100/h). It ran dry within
  the first hour and stayed mostly dry; only about one search in four went through for the rest of
  the session. To keep sweeping I used:
  - pages already seen in search results (fetched for details);
  - Wikipedia topic pages (fetched) for older well-documented events (TSB, TSE, TARGET2, Travelex,
    NZX, DBS, Patelco, ION, Tesco Bank, UPI, Ukraine 2022);
  - topic/tag listing pages on outlets that allow fetching: The Register `Tag/Outage`, `Tag/Banking`,
    `Tag/Payments`, `Tag/Fintech` (UK/US 2023-2026), CBS News `tag/<bank>` pages (US 2016-2026),
    iTnews `tag/outage` pages 1-13 (Australia 2016-2026), Finance Magnates `tag/outage`.
- Many outlets refuse automated fetches (Reuters, BBC, Guardian, Bloomberg, Finextra, CBC, CNA, AP,
  Japan Times). Some records cite URLs of those outlets that appeared in search results, or in the
  reference list of a fetched Wikipedia page or aggregator page (TSB, TSE, Travelex, NZX, DBS, Patelco,
  ION, Tesco Bank, TARGET2, Robinhood, UPI, Ukraine 2022, SMBC 2025). Those reference URLs were not
  individually fetched; every other URL was either a search result or a successful fetch.
- Source-driven bias to keep in mind: the iTnews outage tag is dense for 2016-2023 and sparse after
  2024, so Australian severity-2/3 events are better covered in early years; The Register's tag pages
  only reach back to late 2023, so UK coverage 2019-2022 is thinner than 2016-2018 and 2023-2026.
  Severity-4 events are much less sensitive to this.

## Severity calibration used (finance)
- 4: national payment rail / card network / central-bank system down or badly degraded 2+ h in
  business time (Visa Europe 2018, TARGET2 2020, Fed 2021, Zengin 2023, UPI 2025, RBA 2026); a
  major market halted 2+ h (ASX 2016 and 2020, TSE 2020, Euronext 2020, BMV 2020, CME 2025); a major
  bank failing across channels incl. payments, ATMs or cards for most of a day or longer with
  national headlines (TSB 2018, NAB 2018, Wells Fargo 2019, Mizuho 2021-02, DBS/Citi 2023-10,
  Capital One/FIS 2025, Barclays 2025); a payment processor's whole platform down for most of a day
  (Square 2023).
- 3: a large bank's app/online banking down for hours to a day (the brief's example); payment app,
  broker or crypto exchange down 1+ h; ransomware shutdown of a sizeable financial firm; regional or
  multi-bank outages lasting many hours; smaller national exchanges halted (NZX 2020); national rails
  degraded off-peak (Faster Payments 2018 Sunday, RBA NPP 2022 evening, FedACH 2026 overnight).
- 2: short (<1 h) or partial outages of major services; small institutions' long outages; partial
  exchange halts (some symbols or product groups).
- No finance-primary event reached 5. The largest finance disruptions of the decade (Rogers/Interac
  2022, CrowdStrike 2024, AWS 2025) are primary events of the telecom and cloud sectors.

## Cross-sector notes
- Recorded here with sector "cloud": 2026-10-20 Google Cloud europe-west2 power event (Revolut, Lloyds,
  HSBC, UK courts). The cloud file will probably hold the same event; dedupe on date + Google.
- Recorded here as finance with a cloud supplier as cause: 2026-05-07 Coinbase/AWS cooling failure;
  2025-11-28 CME/CyrusOne; 2025-01-15 Capital One/FIS; 2023-10-14 DBS/Citi/Equinix; 2020-12-07
  Interactive Brokers/Equinix; 2020-10-09 BMV/Kio Networks.
- Not recorded here (other sectors' primary events with big finance impact): Dyn DDoS 2016-10-21
  (PayPal), AWS S3 2017-02-28, Telstra payments outage 2019-06 (ING, Bendigo, Cuscal ATMs), Akamai
  2021-06-17 and 2021-07-22 (Australian banks), Fastly 2021-06-08, Rogers 2022-07-08 (Interac),
  Optus 2023-11-08 (EFTPOS, bank SMS codes), CrowdStrike 2024-07-19, AWS 2025-10-20 (Venmo,
  Coinbase, Lloyds), Cloudflare 2025-11-18, NotPetya 2017-06-27 (Ukrainian banks), Coles 2020-10-09
  and Greggs 2024-03-20 (retail payment systems).

## Known gaps (searched for but could not source before the search budget ran out)
- ECB T2 outage 2025-02-27 (likely severity 4) - no source obtained.
- NSE India halt 2021-02-24 (likely 4); NSE 2017-07-10; HDFC Bank 2020-11-21 outage and RBI ban;
  DBS 2021-11-23 two-day outage; Xetra 2020-04-14; LSE delayed open 2019-08-16; NYSE glitch
  2023-01-24; ICBC Financial Services ransomware 2023-11-08; Wells Fargo missing deposits 2023-03;
  Tyro terminal outage Jan 2021 (one-third of merchants for about a week; exact start date not found,
  so left out); Federal Reserve incident in 2019 named in the task; UK bank outages 2019-2022 beyond
  those listed; Canada 2023-2026 (TD 2025-03, BMO 2024, Scotiabank payroll 2024, multi-bank
  2026-04-13); ASX December 2025 outage (security software upgrade; details paywalled).

## Excluded / held back
- Lloyds group 2026-03-12 glitch showing other customers' transactions: data exposure, not downtime.
- Scotiabank 2025-05-21 (~45 min, one source); TSB business banking 2019-02-04 (business customers
  only, one source); Wells Fargo 2023-08-03 missing deposits (~100 reports, "limited number");
  Coinbase Super Bowl ad 2022-02-13 (a few minutes); UPI 2025-08-07 (brief, no Reuters-level source).
- Westpac NZ 2020-05 network outage: page fetched without body, details unverifiable.
- Interactive Brokers 2026-08-05 (fraction of a percent of clients, <1 h); Vanguard 2026-11-11 (no
  confirmed outage); BSE 2026-11-11 (20-minute data delay); Stripe/Zelle 2026-11-08 (tracker only).
- Several small Australian sev-2 incidents in the iTnews listings (ME Bank 2017/2018, Bankwest 2017,
  NAB 2017/2019/2020, CBA 2018/2019, Bendigo 2019/2020, Teachers Mutual 2023) were not recorded, to
  avoid inflating early years relative to later ones.

## Doubts worth a second look
- Westpac 2026-11-10: start (about 4pm AEDT) and end (11:09pm per a payment provider) come from weak
  sources; the event itself is well attested.
- UPI 2025-04-12 rated 4 on Moneycontrol/Wikipedia sourcing; the brief wants UPI only with
  Reuters/BBC-level coverage, which I believe existed but could not cite.
- Square 2023 (4), NAB 2018 (4) and RBA 2026 (4) sit on the 3/4 boundary; DBS 2023-10-14 was raised
  to 4 after the MAS findings (2.5 million failed transactions, two banks, two days partial).
- FedACH 2026-03-03 is sourced only from payment firms' status pages (no news article found).
