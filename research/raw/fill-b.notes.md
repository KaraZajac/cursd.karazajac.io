# Fill-in pass B (workplace, aviation, public, commerce): notes

Output: `fill-b.jsonl`, 42 records (each with its own `sector`): public 20, aviation 9,
commerce 7, workplace 6. Severity: 4 x2, 3 x28, 2 x12. Every record was checked against
`data/events.json` and all other `raw/*.jsonl` files (same organisation within three days)
before it was written. By the end of the pass the lead had already merged most of these
records into `events.json`.

## Records added (year: severity x count)

| sector | records |
|---|---|
| aviation | 2016: 2x1 · 2019: 2x1, 3x2 · 2023: 2x2, 3x2 · 2024: 2x1 |
| workplace | 2017: 2x1 · 2018: 2x1 · 2019: 3x1 · 2020: 3x1 · 2022: 3x1 · 2025: 3x1 |
| public | 2019: 3x4 · 2020: 2x1, 3x4 · 2021: 3x1 · 2022: 3x2, 4x1 · 2023: 3x3, 4x1 · 2024: 3x2 · 2025: 3x1 |
| commerce | 2017: 2x2 · 2019: 2x1, 3x1 · 2021: 3x1 · 2022: 3x1 · 2024: 2x1 |

Severity 4: Vanuatu government network (2022-11-06; whole national government offline for
weeks, emergency lines included) and South Korea's Saeol local-government network
(2023-11-17; civil-document issuance halted nationwide for about 2.5 days).

## Targets: found
- Public, all 18 named targets: Victoria hospitals 2019-09-30, 22 Texas
  towns 2019-08-16, New Orleans 2019-12-13, SBA E-Tran 2020-04-27 (rated 2, extent disputed),
  Virginia voter portal 2020-10-13, myGov 2020-03-23, Brazil STJ 2020-11-03, ConecteSUS
  2021-12-10, AIIMS Delhi 2022-11-23, Vanuatu 2022-11-06, Montenegro 2022-08-26, South Korea
  Saeol 2023-11-17, Südwestfalen-IT 2023-10-30, Kenya eCitizen 2023-07-23, PhilHealth
  2023-09-22, Fulton County 2024-01-29, RIBridges 2024-12-13, SSA website 2025-03-31 (one
  record standing for weeks of repeated outages; the dated outage is "last Monday" in the
  Washington Post story of 7 April). Also added: Florida voter portal 2020-10-05, Johannesburg
  city network 2019-10-24.
- Commerce: Tesco 2021-10-23, Sobeys 2022-11-05. Non-cyber retail 2016-2020: Starbucks
  2017-05-16 (2), Tesco online grocery 2017-06-20 (2), Costco.com Thanksgiving 2019-11-28 (3).
  Also Johannesburg City Power 2019-07-25 (2, energy) and Tesco 2024-01-21 (2).
- Workplace: Yahoo Mail 2025-12-22 (3; 20,000 Downdetector reports). Microsoft: Teams login
  outage 2019-02-18 (3), Outlook desktop crash 2020-07-15 (3), Exchange Online/Teams APAC
  2022-12-01 (3), and two 2s for the thin years (Office 365 sign-in 2017-05-10, login loop
  2018-10-26).
- Aviation: Air India/SITA 2019-04-26 UTC (27 Apr IST) (3), KLIA airport systems 2019-08-21
  (3), Delta check-in/boarding 2019-06-19 (2), United ground stop 2023-09-05 (2), FAA: Miami
  TRACON power outage 2016-08-25 (2), Miami Center ERAM statewide Florida ground stop
  2023-01-02 (3), Miami/Jacksonville radar 2023-03-06 (2), Potomac TRACON 2023-06-25 (3).
  BA Heathrow T5 baggage 2024-06-25 (2).

## Targets: already in the catalog (skipped)
JetBlue/Verizon 2016-01-14, United 2017-01-22, Delta 2017-01-29, Southwest 2021-06-15/16.

## Targets: not sourced
- GAO-19-514 airline outages: the report (fetched, full text read) names no individual
  outages beyond Delta 2016 and PSA 2018, both already covered. It gives only totals: 34
  outages in 2015-2017 at 11 of 12 airlines, 5 with over 800 disrupted flights, at least 14
  with ground stops. The big ones are already in the catalog; the rest were mostly short.
  CNBC searches for 2016-2018 found no further severity 3+ US airline outages. The 2016-2018
  undercount is mostly severity 2.
- American Airlines 2021-2022: no IT outage found. Searches return 2018-07-29 and 2024-12-24
  (both covered). The Nov 2017 and Dec 2022 American pilot-scheduling glitches caused no
  outage or cancellations.
- United ground stop 2023-02-08: no such event found. United's 2023 technology ground stop was
  2023-09-05, now added.
- FAA failures 2016-2022 causing ground stops: only the Miami TRACON power outage of
  2016-08-25 was found. It is rated 2 and is borderline, because no source says whether utility
  power or FAA equipment failed. The first pass excluded it. Wikipedia's ATC Zero and Ground
  stop pages, Wikipedia facility pages (Potomac TRACON, New York ARTCC), AirlineGeeks and
  several searches restricted to CNBC/CBS/NBC turned up nothing else for 2017-2022. Every
  search engine query is heavily biased to 2025-2026 results, so absence is not proof. Three
  2023 FAA events surfaced along the way and are added.
- Workplace: no severity-3 Microsoft 365 outage found for 2016, 2017, 2018 or 2024 beyond those
  already in the catalog. The Register's Office 365/Outlook/Teams tags and ENow's log show only
  partial or short incidents for those years (two added as 2s). 2024: Teams 2024-01-29 is
  within three days of the catalogued 2024-01-26 outage; 2024-07-18 and 2024-07-30 are in
  `cloud`; 2024-12-26 was a short partial Azure power event. Gmail/Google Workspace after
  2021: nothing found (Wikipedia's Gmail outage list stops at 2020-08-20; The Register's Gmail
  tag is empty; Google's status history only covers the last 365 days). Webex after 2018: only
  university IT notices and status-page mirrors, no press coverage.
- Commerce: Starbucks 2019-05-29 not found. Two searches return only April 2015 and May 2017
  (added). The date may be a mix-up with Starbucks' planned closure for bias training on
  2018-05-29. Woolworths (AU) June 2019 not found; searches return only 16 April 2018 (already
  catalogued) and a self-serve checkout outage on 2021-03-10 (one source, not added).
- Not added for want of a second source or a firm date: Loblaws debit outage (around
  2017-04-27), Morrisons/Co-op ACI card failures 2021-01-24/26 (a "very small number" of
  transactions), Virginia voter-registration crash on 2016-10-17 (mentioned only in passing
  by AP), Teams message delays 2021-02-17, Microsoft 365 partial outages 2023-04-20 and
  2023-06-20, Outlook.com connected accounts 2016-10-06, Yahoo/AOL on 1 Dec 2025 (a
  TechRadar live blog whose date could not be confirmed).

## Records resting on one source
Teams 2019-02-18, Outlook 2020-07-15, Exchange/Teams APAC 2022-12-01, Office 365 2017-05-10
and 2018-10-26, Tesco 2017-06-20 and 2024-01-21, BA T5 2024-06-25 (all The Register);
Johannesburg x2 (The Register); ConecteSUS (RTE); Delta 2019-06-19 (CNBC); Miami radar
2023-03-06 (Reuters via Yahoo; CBS Miami also covered it, per the first pass).

## Severity calls worth checking
- Texas 22 towns (3): each town small; rated 3 for the simultaneous hit and national coverage.
- AIIMS Delhi (3): one institution, but India's largest public hospital, on paper for about two weeks.
- Montenegro (3, not 4): officials reported no lasting damage; matches Albania 2022 (3).
- Vanuatu (4): whole national government and emergency lines down for weeks, small country.
- Potomac TRACON 2023-06-25 (3): about 1.5 h ground stop at three major airports; lower end of 3.
- Costco 2019 (3): "16 hours" comes from Downdetector-based outside estimates; CNBC described
  a brief total outage after hours of slowness.
- Yahoo Mail 2025-12-22 (3): the end time was not reported.
- Region field: APAC record 2022-12-01 lists the main APAC markets because Microsoft named
  only "APAC".

## Possible catalog problems found
- Duplicate: the UK e-gates failure of 2023-05-26 is in `events.json` twice, once as
  `aviation` ("Nationwide UK Border Force e-gate failure causes hours-long passport queues")
  and once as `public` ("UK passport e-gates fail nationwide over bank holiday..."). Keep one.
- Hawaiian Airlines 2023-05-12 is rated 2. Simple Flying (2023-05-14) says flights could not be
  dispatched for about four hours, with rolling delays all day and passengers stranded 12+ hours
  at Honolulu; that reads as a 3 under the brief.

## Method
About 40 web searches got through. The shared budget was exhausted for most of the pass, and
the rest of the work used direct fetches: the GAO-19-514 PDF; The Register tag pages (Office 365,
Outlook, Microsoft Teams, Tesco, Retail, aviation, South Africa, DOGE, Yahoo, Gmail, Webex);
BleepingComputer tag pages (government, LockBit, Rhode Island, Brain Cipher, Germany, outage);
ENow's Microsoft 365 outage log; Wikipedia (Anonymous Sudan, LockBit, ATC Zero, Ground stop,
Gmail, PhilHealth, facility and airline pages); Simple Flying tags; and Google's Workspace
status history. Reuters, AP, BBC, the Guardian, the Washington Post and several local papers
could not be fetched. Where those are cited, the URL was seen in a search result or in a
Wikipedia reference list, and the record also cites a page that was fetched.
