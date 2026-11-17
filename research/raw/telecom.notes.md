# telecom sector notes

Output: `telecom.jsonl`, 48 events (severity 2-5), 2016-01-01 to 2026-11-17.

## Events per year (severity 5 / 4 / 3 / 2)

| year | total | 5 | 4 | 3 | 2 |
|---|---|---|---|---|---|
| 2016 | 6 | 0 | 2 | 2 | 2 |
| 2017 | 5 | 0 | 1 | 4 | 0 |
| 2018 | 3 | 2 | 0 | 1 | 0 |
| 2019 | 1 | 0 | 1 | 0 | 0 |
| 2020 | 3 | 0 | 3 | 0 | 0 |
| 2021 | 2 | 0 | 2 | 0 | 0 |
| 2022 | 4 | 1 | 1 | 2 | 0 |
| 2023 | 6 | 2 | 0 | 4 | 0 |
| 2024 | 6 | 1 | 2 | 3 | 0 |
| 2025 | 7 | 0 | 4 | 3 | 0 |
| 2026 | 5 | 2 | 1 | 0 | 2 |
| all | 48 | 8 | 17 | 19 | 4 |

## Method and roundups used

- Year-by-year searches on carriers, ISPs, 911/112/999/000 failures, satellite and cable events.
- **The session's shared WebSearch budget (200 calls for all sector agents) ran out early and
  only refilled now and then.** About half the work therefore used direct page fetches:
  - Cloudflare Radar quarterly *Internet disruption summary* posts, Q1 2022 to Q3 2026 (the
    main roundup for 2022-2026; shutdowns ordered by governments, power-grid and weather events
    left out per the brief). The Q4 2026 summary is not out yet.
  - Cloudflare Radar Year in Review 2024 and 2025; Wikipedia category "2010s/2020s internet
    outages", the "Internet outage" list, and event pages (2022 Rogers, 2023 Optus, 2025 Optus
    emergency calling, 2024 Africa cables, Viasat hack, 2020 Nashville bombing, Kyivstar, KT,
    Lumen, T-Mobile US, Telstra) plus the URLs they cite.
  - FCC documents where fetchable (AT&T 911 report 2017; Lumen 911 NAL 2023).
  - ThousandEyes annual outage posts, DCD, Ofcom, the FCC site, Reuters and the Guardian
    refused fetches (403/blocked).

## Coverage is uneven (important for the "is it abnormal?" question)

- **2022-2026 is denser than 2016-2021.** Cloudflare's quarterly summaries start in 2022 and
  list mid-size ISP outages (TIM, Virgin Media, Three UK, Telecom Egypt, Bell, Orange España...).
  No equivalent roundup was reachable for 2016-2021, so severity-3 counts before 2022 are
  probably undercounted. **2019-2021 are the thinnest years.**
- Known events I could not source in this session (NOT recorded; worth adding in a later pass):
  - likely sev 5: **KDDI/au Japan, 2022-07-02** (multi-day, tens of millions of lines).
  - likely sev 4: **BT 999 failure 2023-06-25**; **Orange France emergency numbers 2021-06-02**;
    **NTT Docomo 2021-10-14**.
  - likely sev 3: multi-state 911 outage 2020-09-28 (Intrado/Lumen); April 2024 multi-state
    911 outage (Lumen; NE, NV, SD, TX); Massachusetts statewide 911 2024-06-18; Verizon
    2025-08-30 (software); Telefonica Spain 2025-05-20 (112 and internet after an upgrade);
    MEO Portugal 2026-09-13 "mass attack" (Cloudflare mention only); Telstra 000 disruption
    2018-05-04 (government report PDF timed out); Swisscom 112 outages 2020; Tonga cable cut
    2019-01; AT&T 911 outage 2019; T-Mobile 2023-02-14 (Reuters, not fetchable).
- **Aug-Nov 2026:** searched but found nothing major in my sector: the 2026-09-23 Oklahoma
  AT&T 911 problem (one local source), small regional AT&T (2 Oct) and T-Mobile (20 Oct)
  outages, and Vodafone Australia's network-hub failure of 2026-06-18 (one source) were not
  recorded. The search budget ran out before a
  thorough Oct-Nov 2026 sweep, so recent weeks may be under-covered.
- Severity-2 events seen with only one source were skipped (Starlink 2022-08-30, 2023-04-07,
  2023-09-12, 2025-09-15; Vodafone UK 2024-08-14; Verizon Fios 2024-11-12; Lumen DNS
  2025-06-19; Spectrum 2023-08-17; Sky 2023-09-19; TalkTalk 2026-03-25; Telia Finland
  2025-04-01; Bouygues 2025-03-11; Rostelecom DDoS 2026-04-06; Lumen North Dakota 911
  2022-02-22; Shetland cable 2022-10-19; UK cross-network call failure 2016-01-11).

## Judgement calls

- **Fires in carriers' own buildings are included** (Telstra Chatswood 2017, KT Ahyeon 2018,
  Telecom Egypt Ramses 2025) because the story is the carrier's facility failing, like a
  data-centre power failure. The Nashville bombing (2020) is included as instructed. Tonga
  2022 (volcano) is excluded, as are state-ordered shutdowns (Iran, Afghanistan...) and
  power-grid failures (Iberia 2025).
- Cable cuts are included when users were measurably disrupted (Somalia 2017, AAE-1/SMW-5
  2022, Red Sea 2024 and 2025, West Africa 2024, East Africa 2024).
- One record for the Ericsson certificate expiry of 2018-12-06 covering O2 UK and SoftBank
  (same root cause, same day).
- `date` uses the UTC start date when known, so Optus 2023 is 2023-11-07 and Telstra 2026 is
  2026-07-07 (local dates 8 November and 8 July).
- Vodafone UK 2025: Cloudflare's text says 23 October, but its own linked data is for
  13 October; recorded as 2025-10-13.
- Uncertain severities: T-Mobile 2020-06-15 is rated 4 but probably merits 5 (FCC found a
  ~12 h nationwide outage with many failed 911 calls; I could not fetch that report).
  CenturyLink 2018 is rated 5 (37 h, 911 hit in many states). SoftBank's 4.4 h outage is
  folded into the 2018 Ericsson record, rated 5 for O2's ~22 h.
- US nationwide carrier outages: rated 5 when the whole network failed for ~10 h with top
  national coverage (AT&T 2024, Verizon 2026); 4 when partial or shorter (Verizon 2024,
  T-Mobile 2026).

## Overlap with other sectors (possible duplicates when merging)

- Recorded here but other sectors may also log them: Rogers 2022 (Interac, finance), Optus
  2023 and Telstra 2026 (payments), Nashville 2020 (FAA/BNA, aviation), KT 2018/2021 (card
  payments), backbone/BGP events Level 3 2017, CenturyLink 2020, Telia 2016, Orange España
  2024 (cloud).
- Seen but left to other sectors: DENIC .de DNSSEC failure 2026-05-05, Namecheap Phoenix
  data-centre cooling failure 2026-08-13, AWS me-central-1 drone damage 2026-03, Verizon/DQE
  BGP leak 2019-06-24, Google BGP leak in Japan 2017-08-25 (all cloud); FAA ground stop
  2026-11-13 (aviation, even though the cause was telecom).
