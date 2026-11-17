# aviation sector notes

Output: `aviation.jsonl` has 84 events, from 2016-01-14 to 2026-11-16, sorted by date.

## Events per year and severity

| year | sev2 | sev3 | sev4 | sev5 | total | sev3+ |
|---|---|---|---|---|---|---|
| 2016 | 0 | 3 | 2 | 0 | 5 | 5 |
| 2017 | 0 | 4 | 1 | 0 | 5 | 5 |
| 2018 | 2 | 4 | 1 | 0 | 7 | 5 |
| 2019 | 2 | 3 | 0 | 0 | 5 | 3 |
| 2020 | 0 | 1 | 0 | 0 | 1 | 1 |
| 2021 | 0 | 3 | 0 | 0 | 3 | 3 |
| 2022 | 3 | 4 | 1 | 1 | 9 | 6 |
| 2023 | 2 | 4 | 2 | 2 | 10 | 8 |
| 2024 | 3 | 4 | 1 | 0 | 8 | 5 |
| 2025 | 5 | 10 | 1 | 0 | 16 | 11 |
| 2026 | 6 | 5 | 2 | 2 | 15 | 9 |
| all | 23 | 45 | 11 | 5 | 84 | 61 |

Severity 5 (5 events): Southwest holiday meltdown (2022-12-21), FAA NOTAM nationwide ground
stop (2023-01-11), NATS flight-plan failure (2023-08-28), NATS flight-data failure
(2026-09-08), FAA nationwide ground stop (2026-11-13).

FAA events (the owner's focus): NOTAM 2023-01-11 (5); NOTAM 2025-02-01 (2) and 2025-03-22
(2); Philadelphia TRACON/Newark radar and radio loss 2025-04-28 (3); Denver ARTCC radio loss
2025-05-12 (2); Dallas TRACON telecom (Frontier circuits, L3Harris faulted) 2025-09-19 (3);
Potomac TRACON evacuation, overheated circuit board 2026-03-13 (3); Minneapolis ARTCC telecom
2026-08-06 (3); Philadelphia TRACON fibre cut / East Coast halt 2026-09-21 (4); nationwide
ground stop on the L3Harris-run FTI network 2026-11-13 (5).

No FAA equipment-caused disruption at or above threshold was found for 2016-2022. The
candidates found for those years were excluded or below threshold (listed further down).
That is consistent with the 2025-2026 cluster being a real change. However, FAA coverage
for 2016-2022 relied on the "ATC Zero" and "Ground stop" Wikipedia pages and on searches
that returned mostly recent items, so it is not exhaustive.

Border processing at airports, recorded here with also `public`: US CBP 2017-01-02,
2018-01-01 and 2019-08-16; UK Border Force e-gates 2023-05-26 and 2024-05-07.

## Read this before using the counts for trends

1. **Search budget.** WebSearch was shared by every agent in the session (200 calls,
   refilling about 100/hour). It ran out after about 25 aviation searches. After that only
   about 1 attempt in 4 went through (about 30 more in total), so the brief's year-by-year
   sweep with roundups was only partly possible.
2. **Fallback leans to recent years.** Without search, events were found by fetching
   pages directly. The publisher tag pages that list dated articles reach back only a few
   years: The Register /Tag/aviation/ and /Tag/outage/ to 2022; Simple Flying tags to about
   2019; BleepingComputer /tag/airline/ to 2018 (cyberattacks only); AirlineGeeks and AVweb
   tags mostly 2024-2026.
3. **Evidence of under-collection in early years.** Finding a single year-end roundup
   (IEEE Spectrum, "IT failures 2018") raised 2018 from 1 event to 7. The GAO report
   GAO-19-514 (June 2019) counted 34 airline IT outages at 12 US airlines in 2015-2017
   (about 11 a year): 29 disrupted flights, at least 14 caused ground stops, and 5 caused
   800 to 8,000 disrupted flights each. The Sungard online catalog it cites listed 11 more
   from January 2018 to January 2019 (Skift summed this up as "about once a month"). This
   catalog has only 2-4 US airline events a year for 2016-2019, so early years hold only
   the larger, nationally covered outages.
   **For trend comparisons use severity 3 and above (the sev3+ column), and still expect
   2016-2021 to be undercounted.** The 2025-2026 FAA telecom cluster and the run of
   2025-2026 airline ground stops (Alaska x2, United x3, American, JetBlue, Southwest x2,
   Frontier) look real, but the size of the increase is overstated by the collection
   method.

## Sources used to find events
- Year-end roundups: IEEE Spectrum "IT failures 2018: all the old familiar faces" (27 Dec
  2018), IEEE Spectrum "2018's IT failures have a familiar look already" (9 Jan 2018),
  IEEE Spectrum "2021 Cybersecurity and IT Failures Roundup" (covers 2020; 6 Jan 2021),
  the Core6/Continuity "19 of the worst IT outages in 2019" recap (used as a lead only),
  and GAO-19-514 plus Nextgov's write-up (14 Jun 2019). No CRN, ThousandEyes, DCD or
  Downdetector roundup could be searched for.
- Wikipedia: "2016 in aviation" ... "2026 in aviation" (these list almost no IT outages);
  event pages ("2023 FAA system outage", "2026 FAA nationwide ground stop", "2022
  Southwest Airlines scheduling crisis", "2024 Delta Air Lines disruption", "2024
  CrowdStrike-related IT outages", "2023 Philippine airspace closure", "November 2026
  technology outages"); "Ground stop"; "ATC Zero"; and the reference lists of the NATS
  Holdings, Collins Aerospace, Lufthansa, Sea-Tac and British Airways pages.
- Tag pages: The Register (aviation, outage); Simple Flying (it-outage incl. /2/,
  ground-stop incl. /2/, outage, system-outage, it-failure, notam, cbp, e-gates,
  cyberattack, air-traffic-control, baggage-handling, sabre, amadeus, sita, nav-canada);
  BleepingComputer (airline incl. page 2, airport); AirlineGeeks (outage, ground-stop,
  system-outage, faa, air-traffic-control, it-outage); AVweb (outage, ground-stop, eram).
- DOT OIG: only the 2025-07-28 audit announcement on the Newark TRACON move (library item
  46879) was reached.
- Used only as leads, never cited: the DataRemote FAA outage timeline (blog) and the
  airspacetimes.com list "Global ATC failures mount in 2026".

## Severity calls worth checking
- National airspace halts outside the US/UK are rated 4: Philippines 2023-01-01,
  Skyguide/Switzerland 2022-06-15, Greece 2026-01-04. Each was a nationwide halt (the sev-5
  parenthetical in the brief) but in a smaller system and for a few hours. The two UK NATS
  failures are rated 5 because each hit the whole UK for 4+ hours with about 1,500-2,000
  cancellations. Eurocontrol ETFMS 2018-04-03 is rated 4 (about half of Europe's ~29,500
  flights delayed, capacity cut ~10%).
- Southwest 2022 is rated 5 (about 16,700 cancellations over ten days; record DOT
  penalty). Delta's CrowdStrike meltdown (2024-07-19) is rated 4 and recorded as the
  airline's own five-day failure (also `cloud`). The CrowdStrike event itself belongs to
  `cloud`.
- Airline ground stops: 1 hour or longer, or with broad delays, are rated 3. Under an hour
  with little knock-on is rated 2 (Alaska 2024-04-17, American 2018-07-29 and 2026-07-28,
  United 2025-09-24, JetBlue 2026-03-10, United 2026-11-16).
- NOTAM outages without a ground stop are rated 2: FAA 2025-02-01 and 2025-03-22, and Nav
  Canada 2023-01-11 (Nav Canada said no flights were delayed, so this one is borderline
  for inclusion).
- AeroData 2019-04-01 is rated 2 (about 40 minutes). An IT-vendor recap claims close to
  3,000 delays, which would make it a 3, but no news source confirmed that figure.
- Denver ARTCC 2025-05-12 (1-6 minute radio loss, no delays) is included as a 2 only
  because it belongs to the 2025 run of FAA telecom failures the owner asked about.
- PSA Airlines 2018-06-14 (about 2,500-3,000 cancellations) is rated 3 rather than 4
  because it was one regional carrier.
- Potomac TRACON 2026-03-13 is an equipment failure (overheated circuit board) that caused
  an evacuation. I included it, but it is arguably a facility incident.

## Records resting on thin sourcing
- Severity 2 with only one outlet (the brief asks for two): US airport website DDoS
  2022-10-10 (BleepingComputer), BA flight planning 2022-12-20 (The Register), Hawaiian
  2023-05-12 (Simple Flying).
- Severity 3 resting on one Simple Flying, AirlineGeeks or Airways article: BA 2019-08-07,
  BA 2022-02-25, BA 2023-05-25, Aer Lingus 2022-09-10, easyJet 2022-05-26 (the article is
  inconsistent on the date, 24 vs 26 May), Sabre 2021-05-21, WestJet 2022-11-05, Spirit
  2023-06-01, SkyWest 2021-10-21, CBP 2019-08-16, UK e-gates 2024-05-07, Southwest
  2025-07-31, Southwest/Amadeus 2026-10-09, Potomac TRACON 2026-03-13, Frontier 2025-01-31
  (Airways only).
- Some source dates come from the URL path or the article byline. Sources whose date could
  not be confirmed were dropped.

## Candidates found but left out
- Weather, power, fire alarm, security or staffing causes: Miami TRACON power failure
  2016-08-25 (cause reads as utility power); Atlanta airport fire/power 2017-12-17;
  Heathrow substation fire 2025-03-20; United operations-centre fire alarm ground stop
  2025-07-24; a DFW/Love Field radio outage blamed on lightning (probably the
  2026-04-26/27 "equipment" event in the airspacetimes list, not confirmed); IndiGo
  December 2025 (crew rules); Airbus A320 software recall 2025-11-28 (product safety, not
  an outage); UK e-gates 2023-09-22 (Home Office said routine maintenance); Jet2 2018
  insider sabotage (staff systems only).
- Below threshold, or sev 2 with a single source: Philadelphia TRACON repeats 2025-05-09
  and 2025-05-11 (about 90 s, early morning); Miami/Jacksonville ARTCC radar 2023-03-06
  (about 1 h, CBS Miami only); Newark radar slowdown 2024-09-02; Oakland Oceanic ATOP
  failure 2025-02-22 (about 1 h); United 2021-09-17 (about 1 h overnight); UK e-gates
  2021-09-24; Alaska 2024-09-22 and 2024-12-02 Seattle ground stops; Alaska app/login
  2025-12-30; American booking outage 2025-06-02 (vendor, about 4 h); Air Canada 2018-02-27 and March 2018
  network failures (no details reachable); Spirit 2018-03-09 ground stop and 2018-08
  dispatch outage (pages would not load); PIA reservation-system problems 2018-09;
  SAS website/app DDoS 2023-02 and 2023-05-24; Hong Kong airport check-in 2023-03-15;
  Auckland MUSE fibre fault 2024-12-11; Changi APP kiosks 2026-11-02; Incheon
  departure-system failures in early November 2026 (one was a Justice Ministry system, so
  `public`); Nav Canada/WestJet Western Canada telecom 2022-07-14 (Zayo); Hawaiian
  2025-06 cyberattack (flights unaffected); Japan Airlines 2016-04-01 system trouble
  (Japan Times paywalled).
- Covered by other sectors: CrowdStrike 2024-07-19 and Azure 2025-10-29 (`cloud`);
  Akamai 2021-06-17 and 2021-07-22 (airline websites, `cloud`); Rogers 2022-07-08
  (`telecom`); Malaysian immigration autogates 2024-12-08 (land border, `public`).
- Not verified (leads from the airspacetimes list): Jacksonville ARTCC communications
  outage 2026-01-07, Geneva ACC flight-data problem after a software update (January
  2026), Montréal equipment failure 2026-07-11 (a search found nothing), CPDLC datalink
  outage at four European centres 2026-08-31 (small delays).

## Other doubts
- `date` follows the UTC start, so some events carry the previous local day: ANA
  2016-03-21 (22 Mar JST), Japan ATC 2026-04-20 (21 Apr JST), Incheon 2026-10-29 (30 Oct
  KST), JAL 2024-12-25 (26 Dec JST), Alaska 2025-07-21 (20 Jul PDT), Delta 2018-09-26 (25
  Sep EDT), Southwest 2021-06-15 (14 Jun EDT), Navitaire 2026-02-19.
- FAA NOTAM is dated 2023-01-11 (the ground stop), although the system began failing at
  20:28 UTC on 10 Jan. This is stated in its cause_note.
- 2026-11-13: the root cause was still under investigation. Duffy blamed a newly installed
  router in Arkansas on the L3Harris-run telecom network. Reports differ on router vendor
  (Cisco per the WSJ via Wikipedia; the FAA paused Juniper installs per CNN) and on
  cancellation counts (4,700 to 8,000 on the day).
- Two pairs of same-day, unrelated events: 2026-09-21 (FAA Philadelphia fibre cut and
  NATS Prestwick) and 2025-09-19 (Collins MUSE ransomware and Dallas TRACON).
- Eurocontrol 2018-04-03 lists 12 main European states as `region` instead of "global".
