# context.json: published outage trend numbers

Compiled 2026-11-17 by the context-statistics agent for CURSD. `context.json` is a JSON array of
series (`id`, `publisher`, `title`, `unit`, `values`, `url`, `notes`). Each value has `period` and
`value`; many also have `note`, and a value-level `url` wherever the figure was read at a different
page from the series `url`. Breakdowns use an extra `category` field (period stays a date or year).
Downdetector values also carry `rank`, `service` and `region`.

Every figure was read in this session at the URL given (PDFs were downloaded and read with
pdftotext or rendered to images to read the charts). Where a value is the sum of two printed
numbers, or my own tally of a published list, the note says so. Nothing is estimated.

## What is in the file (34 series)

| Topic | Series | Coverage |
|---|---|---|
| Uptime Institute outage analysis | 11 series: operators with an outage in 3 years, serious/severe share, cost >$100k, cost >$1M, public outages tracked per year, public outage severe/serious shares, power as primary cause, third-party share, 2019-2020 respondent measures | 2016-2025 (public outage count 2016-2025; surveys 2019-2025) |
| Downdetector (Ookla) year-end lists | `downdetector-largest-2025` (29 entries: global top 3 + US/CA, Europe, APAC, LATAM, MEA), `downdetector-largest-2024` (global top 2) | 2024, 2025 only |
| Cloudflare Radar | annual major outages 2023-2025; Q3 2026 total and by cause | 2023-2026 |
| ThousandEyes (via Network World weekly reports) | weekly global, US, ISP and public-cloud outage events Jul 2023-Nov 2026; older 3-category weekly global/US counts Jul 2020-Jun 2023 | 2020-2026 |
| ENISA | EU telecom incidents 2012-2024, user hours lost 2012-2024, very-large-impact incidents 2012-2024, trust-services incidents 2023-2024 | 2012-2024 |
| UK banks | Treasury Committee: 158 IT failures at nine banks/building societies, Jan 2023-Feb 2025 | one aggregate |
| US | GAO: FAA 2024 assessment of 138 ATC systems (51 unsustainable, 54 potentially unsustainable); GAO-18-198 analysis of FCC NORS data: wireless outages reported to the FCC per year and per million subscribers | 2009-2016 (wireless); 2024 (FAA) |
| Cloud downtime | Parametrix critical events and critical downtime hours (AWS+Azure+GCP) 2022-2025, all-severity events 2022-2023, human-error share 2022-2024; AWS Post-Event Summaries per year 2011-2026 (my tally of AWS's list) | 2011-2026 |

## Headline readings (for the dashboard narrative)

- **Uptime Institute (8th edition, May 2026):** outage frequency per site has fallen for five years in a
  row (operators reporting an impactful outage in the past 3 years: 74% in 2020 -> 50% in 2025), but
  improvement is slowing; about 1 in 10 impactful outages is serious/severe (10% in 2025, 9% in 2024,
  14% in 2022, ~20% in 2021). Costs keep rising: 57% of outages cost >$100k and 20% >$1M (2025 survey).
  Publicly reported outages tracked by Uptime have been flat at 109-122 a year since 2020 (27 in 2016,
  165 in 2019, the peak partly from better collection). Fibre/connectivity and telecom failures rose in
  2025; Uptime expects 10-20 (or 15-20) serious/severe public outages worldwide each year.
- **ENISA (EU telecom):** major incidents hover around 150-170 a year since 2016 and hit a record 188 in
  2024; user hours lost fell to 1,743 million in 2024 after OTT-driven peaks in 2021-2023 (11,209 million
  in 2022). Very-large incidents fell from 114 (2017) to 62 (2021) and rose again to 92 (2024).
- **Parametrix (hyperscalers):** critical events 29 (2022) -> 40 (2023) -> 49 (2024) -> 45 (2025);
  critical downtime peaked at 244.8 h in 2024 and fell 28% to 175.3 h in 2025, with the big events in
  H2 2025 (AWS us-east-1 Oct 2025).
- **ThousandEyes weekly counts:** global network outage events per week had a median of 171 (Jul-Dec 2023)
  and 181 (2024), then 302 (2025) and 387 (2026 to 15 Nov; range 236-687). Much of the rise may be
  methodological: public-cloud network outages went from a median of 14-24 a week (2023-2024) to 123 a week
  in 2026. Use the weekly series to judge whether a week is unusual against recent weeks, not for
  multi-year trend claims. Week of 9-15 Nov 2026: 419 global, 282 US. Agent-computed means of the published
  weekly totals (global / US): Jul-Dec 2023 172 / 74; 2024 185 / 79; 2025 299 / 128; 2026 to 15 Nov 401 / 252.
- **US wireless outages (GAO from FCC NORS):** 808 reports in 2009 rising to 2,400-3,000 a year in 2011-2016
  (2,977 in 2016; 7.52 per million subscribers). No public NORS counts after 2016 were found.
- **Cloudflare Radar:** 180+ (2023), 225 (2024), 174 (2025 YIR; 180+ full year) major Internet
  disruptions, around half government-directed shutdowns; Q3 2026: 49.
- **Downdetector 2025:** AWS (2025-10-20) 17M+ reports, PSN 3.9M, Cloudflare (2025-11-18) 3.3M.
  2024 (Q1-Q3): Facebook (2024-03-05) 11.1M, CrowdStrike 2024-07-19 ~5M.

## What I could not find or could not read

- **Web search ran out early.** The session-wide WebSearch budget (shared with the sector agents) was
  exhausted after about 10 searches and allowed only four more later in the run, so most work was done by
  navigating publishers' own sites. That is why several topics below are thin.
- **Downdetector/Ookla lists before 2024** (2016-2023) and any 2026 mid-year list: not found. ookla.com
  and downdetector.com refuse automated fetches; ISPreview (which reproduces the tables) returned 403.
  The 2024 list covered Q1-Q3 only; its AT&T (rank 3) and Instagram (rank 4) counts were not in any page read.
  Search results show that Ookla also published an H1 2023 top-10 and a full-year 2022 top-10, but every page
  carrying them (ISPreview, htxt.co.za, gsma.com) returned 403, so none of those figures are recorded.
- **ThousandEyes annual statements** ("outages rose X% in 2024"): thousandeyes.com returned 403 to every request,
  including its 2024 and 2025 outage-trend posts ('internet-report-2024-outage-trends-openai-meta-outages',
  'internet-report-outage-patterns-in-2025'; search snippets suggest they hold monthly 2025 totals and 2023-2024
  ISP-vs-cloud outage shares, but nothing could be read on the page, so no figures from them are recorded). Only the
  weekly Network World figures are included; MEA Tech Watch
  (https://meatechwatch.com/?p=26008, 2025-06-25) independently gives the same 664-event peak for 17-23 March 2025.
- **Cloudflare quarterly counts 2022-2025:** the quarterly summaries explicitly are "not an exhaustive or
  complete list" and give no totals (first stated total: Q3 2026 = 49). The Radar Outage Center
  (radar.cloudflare.com) returned 403; its full annotated list is available through the Radar API with a free
  token, which would allow a proper quarterly count and cause breakdown.
- **UK Treasury Committee:** only the headline 158 incidents (Jan 2023-Feb 2025) via Digit; the committee site
  (committees.parliament.uk) returned 403, so the per-bank counts and exact hours of outage were not read.
  **FCA operational-incident statistics** and **Which? analyses**: not found (fca.org.uk listings 403; no search).
- **FCC 911 / major network outage counts after 2016:** not found. NORS filings are confidential; fcc.gov returned 403 to
  direct fetches. GAO-18-198 gives 2009-2016 wireless counts. A Congressional Research Service report (R48776,
  2025-12-22, read at https://www.everycrsreport.com/reports/R48776.html) only gives FCC Disaster Information Reporting
  System activations (1 in 2016, 3 in 2018 and 2019, 5 in 2023, 7 in 2024; 'activated with increasing frequency'),
  which track disasters rather than IT failures, so they are not in context.json.
- **FAA unscheduled equipment outage counts:** none found. GAO-26-107992 gives the 2024 system-sustainability
  assessment but no outage counts; the DOT OIG FY2027 Top Management Challenges report and the 2018 OIG ERAM
  outage audit have no annual counts.
- **Uptime 2019 and 2020 editions** not read directly (the 2020 PDF link was 404); their key numbers are
  covered by the 2021 and 2026 editions. The 2025 and 2023 editions were read via the Uptime summary page and
  press coverage only.
- **ENISA:** no 2025 telecom report on enisa.europa.eu as of 2026-11-17 (NIS2 replaced the EECC reporting regime
  from Oct 2024). Trust-services counts before 2023 are only in charts and were not transcribed.

## Caveats on comparability

- Uptime numbers come from self-selected survey samples (n = 90-150 for cost questions) and from Uptime's own
  media-based outage database; editions sometimes restate earlier years (e.g. 2020 share with an outage: 74% in
  the 2021/2026 editions, 78% in the 2023 edition as reported by The Register and Network World).
- Parametrix revises earlier years in each edition (2024 critical events: 47 in the 2024 edition, 49 in the
  2025 edition; 2022 critical downtime: 133.5 h vs 150.9 h). The series uses the latest edition per year and
  notes earlier values. Parametrix's monitoring data are proprietary and not downloadable (PDF reports only).
- Downdetector counts are total user reports over an event (not peak, not users affected) and grow with
  Downdetector's audience; platform outages (AWS, Cloudflare, CrowdStrike) include reports against dependent
  services.
- ThousandEyes changed its definition in July 2023 (edge networks added); the two weekly series are separate.
  2020-2022 dates were assigned from the archive's reverse-chronological order; 2020 is sparse.
- ENISA counts depend on national reporting thresholds and on which services are in scope (OTT messaging from
  2021/2022), and the number of reporting countries varies.
- Cloudflare counts Internet connectivity disruptions (mostly shutdowns, cable cuts, power), not application
  or IT-service outages.
- AWS Post-Event Summaries are published at AWS's discretion; the count is a floor.

## Pointer for the cloud/finance catalog

Parametrix's incident note on the Google Cloud europe-west2-b (London) power event of 2026-10-20 gives 06:03-11:39
UTC (5 h 36 min) and names UK banks, NHS digital services and HMCTS as reporting disruption:
https://www.parametrixinsurance.com/reports-white-papers/gcp-outage-october-2026--parametrix-incident-report
ThousandEyes (via Network World) puts the 2026-11-12/13 Microsoft 365 disruption at 20 h 25 min (12:30 EST to
08:55 EST next day).
