# context-cyber.json: published cyber-event series, plus sources.json

Compiled 2026-11-17 by the cyber context agent for CURSD. `context-cyber.json` uses the same format as
`data/context.json` (array of series: `id`, `publisher`, `title`, `unit`, `values`, `url`, `notes`; each
value has `period` and `value`, often `note`, and a value-level `url` wherever the figure was read at a
different page from the series `url`). Breakdowns use `category` (only the Emsisoft series). No id clashes
with `data/context.json` (checked on every write).

Every figure was read in this session at the URL given. PDFs were downloaded and read with pdftotext, and
charts were rendered to images and read where the numbers were only in the chart. Where a value is my own
tally of a published list, file or API (HHS, ICO, KEV, CFR, CSIS, NVD, SEC) or simple arithmetic on printed
numbers, the series or value note says so. Nothing is estimated. **No web searches were used**: everything was
found by fetching publishers' own pages, sitemaps, CSV/JSON downloads, APIs and Internet Archive captures.

Period formats: `YYYY`, `YYYY-Qn`, `YYYY-Hn`, `YYYY-MM`, and `YYYY-MM/YYYY-MM` for fiscal or reporting years
(Australia July-June, US federal October-September, ENISA July-June). UK NCSC review years (September-August)
are labelled by the year in which they end, with the window in each value note.

## What is in the file

| Topic | Series (ids) | Coverage |
|---|---|---|
| FBI IC3 annual reports | `fbi-ic3-complaints` (2000-2025), `fbi-ic3-losses` (2001, 2005, 2011-2025), `fbi-ic3-ransomware-complaints`, `fbi-ic3-ransomware-losses` (2015-2025), `fbi-ic3-critical-infrastructure-ransomware` (2021-2025) | 2000-2025 |
| UK NCSC annual reviews | `ncsc-incidents-supported-2017-2021`, `ncsc-incidents-handled` (2022-2026), `ncsc-nationally-significant-incidents`, `ncsc-highly-significant-incidents`, `ncsc-incident-reports` | 2017-2026 |
| Australia ASD/ACSC threat reports | `asd-cyber-incidents-responded`, `asd-cybercrime-reports` (FY2019-20 to FY2025-26), `asd-ransomware-incidents`, `asd-c2-incidents`, `asd-cyber-incidents-monthly` (36 months: FY2019-20, FY2023-24, FY2024-25) | 2019-2026 |
| US federal (OMB FISMA reports) | `us-federal-incidents-fisma` (FY2017-FY2018, FY2021-FY2023), `us-federal-major-incidents-fisma` (FY2018, FY2022-FY2023) | 2016-2023 |
| US listed companies (SEC) | `sec-8k-item-105-filings` (monthly, 2023-12 to 2026-11) | 2023-2026 |
| Ransomware money | `chainalysis-ransomware-payments` (2019-2025), `coveware-average-ransom-payment` (2018-Q3 to 2026-Q3), `coveware-median-ransom-payment` (2019-Q4 to 2026-Q3), `coveware-ransom-payment-rate` (14 quarters 2019-2026) | 2018-2026 |
| Ransomware activity | `ransomware-live-victims-monthly` (2023-01 to 2026-11), `ransomware-live-victims-annual`, `emsisoft-us-public-sector-ransomware` (2019-2024, by category) | 2019-2026 |
| DDoS | `cloudflare-ddos-attacks-quarterly` (2024-Q1 to 2025-Q4), `cloudflare-ddos-attacks-annual` (2023-2025), `cloudflare-network-layer-ddos-annual`, `cloudflare-network-layer-ddos-quarterly` (to 2026-Q3), `netscout-ddos-attacks-annual` (2019-2021), `netscout-ddos-attacks-half-year` (5 half-years 2021-2026) | 2019-2026 |
| Breaches and regulators | `hhs-ocr-hacking-breaches`, `hhs-ocr-breaches-total`, `hhs-ocr-hacking-individuals` (2010-2026), `ico-cyber-breach-reports`, `ico-ransomware-breach-reports` (2019-Q1 to 2026-Q3), `itrc-us-data-compromises` (2016-2024), `uk-csbs-businesses-breached` (2017-2026) | 2010-2026 |
| Verizon DBIR | `verizon-dbir-ransomware-share` (2021-2026 editions), `verizon-dbir-vuln-exploitation-share` (2025-2026), `verizon-dbir-third-party-share` (2024-2026) | 2021-2026 |
| EU | `enisa-threat-landscape-incidents` (3 reporting years, not comparable) | 2022-2025 |
| Vulnerabilities | `cisa-kev-additions`, `cisa-kev-ransomware-known` (2021-2026), `nvd-cves-published` (2006-2026) | 2006-2026 |
| Event lists (20 years) | `csis-significant-cyber-incidents` (2006-2026), `cfr-state-sponsored-cyber-operations`, `cfr-state-sponsored-disruptive-operations` (2005-2023) | 2005-2026 |

## Headline readings (for the dashboard narrative)

- **Long view (the 20-year question).** The series that span 2006-2026 are IC3 complaints (2000-2025), the
  CSIS significant-incident list (2006-2026), NVD CVEs (2006-2026), the CFR tracker (2005-2023) and HHS hacking
  breaches (2010-2026). All rise strongly, but each mixes real growth with more reporting and collection: IC3
  complaints went from 16,838 (2000) to 1,008,597 (2025), with a step in 2020 (+69%); HHS hacking/IT breaches
  from 8 (2010) to 546-656 a year since 2021, now over 80% of all health breaches; CSIS entries from 4 (2006) to
  104-132 a year in 2018-2023, then 59-68 a year in 2024-2026 (curation); CFR state-sponsored operations from
  1-10 a year (2005-2010) to 109-149 a year (2020-2022).
- **Is 2026 unusual?** Several current measures are at or near records: UK ICO cyber breach reports hit a record
  1,371 in 2026-Q3 (previous peak 1,127 in 2023-Q2); Ransomware.live leak-site victims reached 9,296 by 17 Nov
  2026 against 8,227 in all of 2025 (August 2026, 1,162, is the busiest month on its page); ASD responded to
  1,524 incidents in FY2025-26 (+20%, 'a 36% rise over the past five years'); Cloudflare network-layer DDoS
  attacks in 2026-Q3 were +208% year on year; CISA KEV additions in 2026 (298 to 17 Nov) are the most since 2022;
  the NVD published 98,546 CVEs (excluding rejected) in 2026 to 17 Nov, against 48,150 in all of 2025 and
  4,150-7,928 a year in 2006-2016 (a disclosure measure, not attacks). Against that, ransomware money is falling:
  Chainalysis' 2025 on-chain total ($820M, 'likely to approach or exceed $900 million') is below 2023's $1,230M,
  Coveware's payment rate is about 20-23% (85% in
  Q1 2019), UK ICO ransomware reports in 2026 are the lowest since mid-2020, NCSC nationally significant
  incidents fell from 204 (2024-25) to 80 (2025-26), and material-incident 8-Ks (Item 1.05) stay at 0-4 a month
  (0-3 in 2026).
- **FBI IC3:** losses rose every year from 2015 to $20.877 billion in 2025; ransomware complaints 3,611 (2025),
  of which 2,118 came from critical-infrastructure organisations (my sum of the chart; 1,193 in 2023). IC3 losses
  are fraud-dominated and the ransomware losses exclude downtime.
- **UK NCSC:** 'incidents handled' 355 -> 371 -> 430 -> 429 -> 337 (2021-22 to 2025-26); nationally significant
  63 -> 62 -> 89 -> 204 -> 80; highly significant 1 -> 4 -> 12 -> 18. The NCSC links part of the 2024-25 rise to
  exploitation of Ivanti, Fortinet and SharePoint flaws ('These three CVEs alone were associated with 29
  incidents').
- **Verizon DBIR:** ransomware (with extortion from 2024) in 10% of breaches (2021 edition) -> 25% -> 24% -> 32%
  -> 44% -> 48% (2026); vulnerability exploitation is now the top initial access vector (31% in 2026, 20% in
  2025); third-party involvement 15% -> 30% -> 48%.
- **US public sector (Emsisoft):** 192 (2021), 220, 321, 373 (2024) hospital systems, school districts, colleges
  and governments hit; hospital systems 27 -> 85.
- **SEC Item 1.05:** 59 original 8-Ks declaring a material cybersecurity incident from December 2023 to 17 Nov 2026
  (24 in 2024, 15 in 2025, 18 in 2026) plus 26 amendments.
- **DDoS:** Cloudflare mitigated 14.0M (2023), 21.3M (2024), 47.1M (2025) attacks; NETSCOUT saw 8.5M (2019),
  10.09M (2020, record), 9.75M (2021) and >9.1M in 1H 2026 (new counting method since 2022). Cloudflare's 2021-2023
  reports give only percentage changes that mix attacks, traffic and requests (e.g. network-layer attacks +109% YoY
  in 2022-Q2, -13% YoY in 2022-Q4, +175% YoY in 2023-Q4), so no quarterly series is built for those years.

## What I could not find or could not read

- **Australia's cyber.gov.au and asd.gov.au** refused every connection (HTTP/2 stream resets) to curl, to the
  WebFetch tool and to headless Chromium. All ASD figures were read from Internet Archive captures of the ASD
  pages and PDFs (capture URLs in the file). FY2020-21 to FY2022-23 give only rounded headline numbers
  ('over 1,100'), and the pre-2019 ACSC/CERT Australia reports use different definitions (not included).
- **US FISMA reports:** whitehouse.gov now returns 404 at the original paths. A month-by-month search of the
  Wayback Machine's index of whitehouse.gov upload folders found the FY2018, FY2022 and FY2023 reports (FY2017
  comes from the FY2018 report and FY2021 from the FY2022 report); FY2016, FY2019, FY2020 and FY2024 were not
  found (many index queries returned 503/504). Federal incidents: 35,277 (FY2017), 31,107 (FY2018, the first year
  with no major incident), 32,543 (FY2021), 29,319 (FY2022, corrected), 32,211 (FY2023, 11 major incidents).
  GAO's FY2006-FY2015 federal incident counts could not be located without search.
- **ITRC** annual reports are behind a form; counts for 2016-2024 come from ITRC press releases. 2005-2015 and
  2025 were not in any readable page.
- **NETSCOUT:** half-year counts for 2022-H1 to 2025-H1 (except 2023-H1) are only in gated PDFs.
- **Cloudflare:** quarterly DDoS reports before 2024 give no attack counts; from 2026 Cloudflare reports
  network-layer attacks and HTTP DDoS *requests*, so total attack counts stop at 2025-Q4 (2025-Q4 itself is derived
  from the 2025 total minus the Q3 year-to-date figure).
- **Verizon 2026 DBIR** full PDF returned an HTML page (gated or moved); the 2026 figures come from the 2026
  executive summary PDF.
- **ENISA:** no comparable yearly total exists (2,580 / 11,079 / 4,875 incidents in three editions with changing
  methods); no EU-level yearly count of 'significant incidents' under NIS/NIS2 was found.
- **UK NCSC 2017 and 2018 reviews** were not read directly; their totals (590, 557) come from the 2021 review.
- **Sophos** (State of Ransomware) refused connections; **UMD CISSM** Cyber Events Database could not be found
  (old URL 404 after the move to gpi.umd.edu; its app host timed out); **Guardian** API needs a key (test key
  401); **GDELT** answered 429 twice; **Downdetector** 403; **FCC** 403; **FAA ASPM/OPSNET** timed out.
- **EuRepoC** was downloaded and tallied (3,414 incidents 2000-2024) but is not in context-cyber.json: its jump
  from 160 incidents (2021) to 723 (2023) mirrors the start of continuous coding, so it would mislead as a trend.
  Per start year: 2015 131, 2016 166, 2017 135, 2018 120, 2019 91, 2020 71, 2021 160, 2022 354, 2023 723,
  2024 700 (ransomware-type incidents 34 in 2022, 214 in 2023, 220 in 2024).
- **HACKMAGEDDON** (one researcher's monthly attack timelines, e.g. 594 events in Q3 2026) was tested but not
  tallied; it is in sources.json.

## Caveats on comparability

- Almost every series counts what gets **reported or collected**, so growth mixes real change with awareness,
  rules and collection effort: IC3 (self-reported complaints, fraud-dominated), HHS and ICO (regulatory breach
  reports, personal data at risk rather than outages), CSIS/CFR/EuRepoC (curated lists), ransomware leak-site
  counts (criminal claims), ENISA (OSINT collection), NVD (disclosure volume). Compare a period with its own
  recent history rather than across decades, and never across a definition change.
- **Definition breaks** to respect: NCSC 2017-2021 'incidents supported' vs 2022+ 'incidents handled after
  triage' (two separate series); DBIR ransomware share widened to include extortion in 2024-2025; NETSCOUT's
  2022 algorithm change; Cloudflare's 2026 switch to HTTP requests; ASD's FY2025-26 recategorisation; Emsisoft's
  healthcare counting before 2022; FISMA FY2022 correction (30,659 -> 29,319); ITRC and IC3 restate earlier years
  slightly (noted per value).
- **Revisions:** Chainalysis revises every year (2022: $457M -> $567M -> $655M -> $637M); ransomware.live
  backfills; the HHS, ICO, KEV, NVD and SEC tallies are as of 2026-11-17 and will change.
- **Vendor telemetry** (Cloudflare, NETSCOUT, Coveware) depends on the vendor's customer base; Coveware's
  averages swing with a few large payments (Coveware prefers the median).
- **Partial years:** 2026 values in HHS (to 16 Oct), KEV, ransomware.live, NVD and SEC (to 17 Nov) and CSIS (to
  October) are year-to-date.

## sources.json (machine-readable inventory)

28 entries, each saying what was actually fetched. `access` uses the five requested values plus `HTML only` for
HACKMAGEDDON (blog posts, no download). Use: CISA KEV, Ransomware.live, HHS OCR (headless browser), Cloudflare
Radar API (free token), IODA, BTS on-time CSVs, Hacker News Algolia, Wikimedia pageviews, FAA ATCSCC advisories,
UK ICO CSV, SEC EDGAR full-text search. Maybe: NVD, CFR (stale since 2023), EuRepoC, VCDB, Guardian (key), GDELT
(rate limit), IsDown (paid), Access Now STOP, RansomLook, ransomwatch (archived), HACKMAGEDDON. No: UMD CISSM
(unreachable), Downdetector, StatusGator (paid, redundant), FCC NORS, FAA ASPM/OPSNET, OONI.

## Top five for automated collection

1. **Ransomware.live** monthly leak-site victims (free PRO key for a public site), cross-checked with RansomLook:
   the best near-real-time 'is this month abnormal' ransomware signal.
2. **Cloudflare Radar API outage annotations + IODA**: internet-level outages with causes and locations, which
   also allow the quarterly outage counts that the Radar blog does not publish.
3. **CISA KEV JSON** (daily): additions per week or month as a mass-exploitation gauge, plus event flags for the
   cyber catalog.
4. **Regulatory breach reports:** UK ICO quarterly CSV and the HHS OCR portal (monthly headless-browser export):
   stable definitions over 7 and 16 years respectively.
5. **BTS on-time performance CSVs** (monthly, about two months' lag): daily cancellations by carrier separate
   IT-outage days from weather days for the aviation sector.

Runner-up: the SEC EDGAR full-text search for 8-K Item 1.05 (monthly, tiny counts, but each filing is a
material incident worth adding to the catalog).
