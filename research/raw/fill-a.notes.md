# Fill-in pass A: cloud, telecom, consumer, finance

Output: `fill-a.jsonl`, **74 records** (sev 5: 1, sev 4: 10, sev 3: 37, sev 2: 26). Every record was
checked against `data/events.json` (same organisation within about three days, plus a fuzzy title/org
check) before it was added. None duplicates a catalog record. None overlaps `fill-b.jsonl`, which
holds aviation, commerce, public and workplace records.

## Records added (sector, year, severity)

| sector | n | by year |
|---|---|---|
| cloud | 20 | 2018: s3 1, s2 1. 2019: s3 1, s2 2. 2020: s2 2. 2021: s3 1, s2 1. 2022: s3 1, s2 3. 2023: s3 1, s2 2. 2025: s3 1, s2 3 |
| telecom | 23 | 2016: s3 1. 2018: s4 1. 2019: s3 1, s2 1. 2020: s3 2. 2021: s4 2, s3 3. 2022: s5 1. 2023: s4 1, s3 1. 2024: s3 2. 2025: s3 4, s2 1. 2026: s3 1, s2 1 |
| consumer | 11 | 2017: s2 2. 2019: s3 2. 2020: s3 1. 2021: s2 1. 2022: s3 1. 2023: s3 2. 2025: s3 1, s2 1 |
| finance | 20 | 2019: s3 2. 2020: s4 3. 2021: s4 2, s3 3. 2022: s3 1, s2 1. 2023: s3 2, s2 2. 2025: s4 1, s2 1. 2026: s3 1, s2 1 |

## Targets: sourced and added

- **Cloud**
  - GitHub 2018-10-21 (3)
  - Azure DNS migration 2019-05-02 (3)
  - Google Cloud load balancer 2021-11-16 (3)
  - AWS us-east-1 power 2021-12-22 (2): one availability zone, so rated 2 like AWS Tokyo 2019
  - Datadog 2023-03-08 (3)
  - Heroku 2025-06-10 (3)
- **Telecom**
  - KDDI, dated 2022-07-01 UTC (5)
  - BT 999, 2023-06-25 (4)
  - Orange emergency numbers, 2021-06-02 (4)
  - NTT Docomo, 2021-10-14 (4)
  - US multi-state 911, 2020-09-28 (3)
  - Lumen 911 in NE, NV and SD, dated 2024-04-18 UTC (3). The Del Rio, Texas failure was unrelated.
  - Massachusetts 911, 2024-06-18 (3)
  - Verizon, 2025-08-30 (3)
  - Telefónica, 2025-05-20 (3)
  - MEO DDoS, dated 2026-09-13 UTC (3)
  - Telstra 000, dated 2018-05-03 UTC (4)
- **Consumer**
  - Meta 2019-04-14 (3), 2019-07-03 (3), 2021-03-19 (2) and 2025-04-12 (2)
  - Twitter 2023-02-08 (3) and 2023-07-01 (3)
  - PSN and Nintendo, Christmas 2017 (2): one record for both
  - ChatGPT 2025-01-23 (3)
  - Apple 2020-11-12 (3)
  - Spotify 2022-03-08 (3): caused by Google Cloud Traffic Director plus a gRPC bug, per Spotify's own report, so it has `also: cloud`
- **Finance**
  - ECB T2 2025-02-27 (4)
  - NSE India 2021-02-24 (4)
  - HDFC Bank 2020-11-21 (4)
  - DBS 2021-11-23 (4)
  - Xetra 2020-04-14 (4), and its repeat on 2020-07-01 (4)
  - LSE 2019-08-16 (3)
  - NYSE 2023-01-24 (2)
  - Wells Fargo 2023-03-10 (2)
  - Federal Reserve FedACH 2019-12-18 (3): American Banker calls it the second Fed payment disruption of 2019
  - Tyro 2021-01-05 (3): the start date comes from Tyro's status page

## Targets not sourced, or not added

- **Google Cloud Storage 2019-03-12: no new record.** It is the same event as the catalog's 2019-03-13 workplace record. Google's incident #19002 ran 18:40-22:50 PDT on 12 March, which is 01:40-05:50 UTC on 13 March. That record already lists `also: cloud`. https://status.cloud.google.com/incident/storage/19002 could be added as a source.
- **Xbox 2023, 2025 and 2026:** no sourced Xbox-only outage found. Search turned up a 2024-05-31 Xbox Live sign-in outage, but LevelUp was the only source, so it is not recorded.
- **Steam and Gemini:** nothing sourced; search budget exhausted.
- **The earlier 2019 Fed disruption** (reportedly Fedwire): date not found.
- **Thin-year leads I could not source:**
  - NSE India trading halt of 2017-07-10, likely 4
  - ChatGPT taken offline on 2023-03-20 after the Redis bug (openai.com refused the fetch)
  - YouTube, October 2017
  - Tonga cable cut, January 2019
  - Swisscom 112 outages, 2020
  - X, 2023-12-21

## Seen but not recorded

- Verizon Fios DNS, 2019-12-18 (one source)
- Brokerage slowdowns (Robinhood, Vanguard, TD Ameritrade), 2020-08-31 (one source, no duration)
- Microsoft web properties and Store, 2020-11-04
- Cloudflare latency, 2021-12-16 (one source, sev 2)
- Network Solutions DNS, 2021-05-04 (one source)
- Bendigo e-banking, 2019-12-12
- Sky Muster, 2020-01-20 (3,000-4,000 users)
- IBM Cloud provisioning, Nov 2018 (no significant disruption)
- Rogers Ontario internet, Sept 2023 ("isolated interruptions")
- ASX, Dec 2025 (paywalled)
- Tenable Nessus agents, 2025-01-03 (product bug)
- Microsoft Defender portal, 2025-12-02

## Catalog records to correct

- **T-Mobile 2020-06-15:** fill missing fields and consider raising to 5. The FCC staff report of
  2020-10-22 (read via the tellusventure.com mirror PDF; FCC page
  https://www.fcc.gov/document/fcc-issues-staff-report-t-mobile-outage) says the outage started at 12:33 PM EDT
  on 15 June and ended at 12:46 AM EDT on 16 June. Suggested fields:
  - start_utc 2020-06-15T16:33Z, duration_h about 12.2
  - impact: "at least 41% of calls failed, including at least 23,621 911 calls"; the FCC estimates over 250M failed calls from other carriers
  - cause: a fiber link failure plus a routing misconfiguration, worsened by an IMS registration storm; "network" fits

  The current record has start, duration and impact null. Under the telecom pass's rule (5 only when the
  whole network failed) it stays 4. The brief's "millions of people... 4+ hours... nationwide 911" wording
  supports 5. Parent's call.
- No other catalog record was found to be wrong.

## Method and caveats

- **Search budget:** the shared budget was exhausted when I started and refilled only briefly, so I ran
  about 20 searches in all. Most discovery came from direct fetches:
  - BleepingComputer `/tag/outage/` pages 1-6 and 9-20
  - iTnews `/tag/outage` pages 1 and 5-8 (Australia 2018-2021, 2025-2026)
  - TechCrunch day archives (`techcrunch.com/YYYY/MM/DD/`), which work well for dated consumer outages
  - Wikipedia, including Japanese Wikipedia for KDDI and Docomo
  - official pages: GitHub blog and availability report, Google Cloud incident page, Datadog, Heroku,
    Spotify Engineering, OpenAI status, Tyro status, MAS, FCC consent decree, Nebraska PSC order,
    Deutsche Börse newsboard
- **Sources seen in a fetched page or a search result but not fetched themselves** (blocked or unreachable):
  - Asahi (KDDI) and Nikkei (Docomo), from Japanese Wikipedia
  - Business Standard (NSE)
  - Ofcom (BT 999)
  - mass.gov (Massachusetts 911)
  - rr.pt (MEO)
  - Bloomberg (LSE, FedACH)
  - Reuters (NYSE)
  - Fox Business (Wells Fargo)
  - BGR (Christmas 2017)
- Source dates I could not confirm were dropped rather than guessed: Computing, DCD and Usine Nouvelle.
- **UTC dates** (local date in brackets): KDDI 2022-07-01 (07-02 JST), Telstra 000 2018-05-03 (05-04 AEST),
  Sky Muster 2019-02-28 (03-01), Lumen 911 2024-04-18 (04-17 CDT), MEO 2026-09-13 (09-14 WEST).
- **Severity calls worth a second look** (when unsure I chose the lower level):
  - possibly higher: Level 3 2016 (3/4), GitHub 2018 (3/4), Azure DNS 2019 (3/4), BT 999 (4/5),
    Docomo (4/5), Telefónica (3/4), Optus 2026-09-11 (2/3), Duo, SentinelOne, Colt and Sageworks (2/3)
  - possibly lower: HDFC (4/3), Chase UK (3/2), MEO (3/2)
  - Xetra July 2020 was raised to 4 to match the rule that a major market halted for 2+ hours is a 4.
  - Twitter 2023-02-08 was raised to 3 to match the catalog's 2020-10-15 tweeting outage.
- Sev-2 records were added opportunistically, mostly from tag-page sweeps, so they are not comparable across years.
- **Shared scratchpad:** another fill agent's `add.py` overwrote mine in the session's shared scratchpad.
  One Telstra record was therefore appended to `fill-b.jsonl` for about a minute. I removed it while it was
  the only line in that file, and it now lives only here. Agents should keep helper scripts in uniquely
  named subfolders.
