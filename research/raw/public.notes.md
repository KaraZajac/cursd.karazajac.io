# Sector notes: `public` (government services and healthcare)

Output: `public.jsonl`, 101 events, sorted by date. All 2026 events were checked against an
official statement or a news article fetched in this session.

## Events per year and severity

| year | total | sev 2 | sev 3 | sev 4 | sev 5 | sev 3-5 |
|---|---|---|---|---|---|---|
| 2016 | 10 | 4 | 5 | 1 | 0 | 6 |
| 2017 | 7 | 3 | 2 | 0 | 2 | 4 |
| 2018 | 4 | 1 | 2 | 1 | 0 | 3 |
| 2019 | 4 | 1 | 3 | 0 | 0 | 3 |
| 2020 | 3 | 0 | 1 | 2 | 0 | 3 |
| 2021 | 8 | 3 | 4 | 0 | 1 | 5 |
| 2022 | 11 | 5 | 3 | 3 | 0 | 6 |
| 2023 | 10 | 4 | 6 | 0 | 0 | 6 |
| 2024 | 17 | 8 | 5 | 3 | 1 | 9 |
| 2025 | 13 | 8 | 4 | 1 | 0 | 5 |
| 2026 | 14 | 10 | 4 | 0 | 0 | 4 |
| all | 101 | 47 | 39 | 11 | 4 | 54 |

Severity 5: WannaCry/NHS (2017-05-12), NotPetya (2017-06-27), Ireland HSE (2021-05-14),
Change Healthcare (2024-02-21).

**Compare years on severity 3-5 only.** Severity-2 coverage is uneven: 2024-2026 have far more
sev-2 records because the listing pages used (BleepingComputer tags, The Register tags,
KonBriefing) reach further back for recent years and are denser for them. The sev 3-5 counts
(3-9 a year) are the consistent series. Nothing in 2026 so far looks abnormal for this sector;
the largest 2026 events are severity 3 (UMMC, ANCPI Romania, University Hospitals Cleveland,
PHP2Shell takedowns).

## Severity rules used for consistency

- Single hospital, small city/county, single regional NHS trust, back-office or specialised
  national service (court noticing, FEC filing, libraries): 2, even when widely covered.
- Multi-hospital health system down for days, large city (Atlanta, Baltimore, Dallas, Oakland,
  St. Paul, Palermo, Columbus), a state government, a national agency system down for about a
  day outside its peak, or a nationwide border-processing failure (CBP 2017/2019, UK e-gates
  2023/2024): 3.
  Border failures are 3 because travellers were delayed, not stopped.
- 100+ hospital chains down across the chain (UHS, Ascension), a national system failing at its
  peak (IRS on Tax Day 2018), nationwide collapse of a public service (2020 unemployment sites,
  NHS 111 via Advanced), or a whole national service down for days with mostly national
  coverage (Costa Rica x2, Indonesia data centre, Korea NIRS fire, Australian census): 4.
- Whole-country critical service down with top international coverage, or a cross-sector
  global attack: 5.
- Ransomware dates are the date systems went down or the attack was detected, not the date of
  the first intrusion. Long ransomware recoveries usually have `duration_h: null` unless a
  source gives a clear restoration point.

## Sources and method

The shared web-search budget (200 calls for all sector agents, refilling about 100 an hour)
ran out early and was only intermittently available afterwards (roughly 45 searches and 200
fetches in total), so the year-by-year sweep was done mainly by fetching listing pages and
then each article:

- BleepingComputer tag listings: `tag/healthcare/` pages 1-11 (Oct 2020 to Nov 2026),
  `tag/government/` pages 1-10, `tag/canada`, `tag/italy`, `tag/germany`, `tag/australia`.
- The Register tag listings: Outage, NHS, Healthcare, Ransomware, Home Office, HMRC, IRS,
  Public Sector (these surfaced the TIGTA report on the 2018 IRS outage, the 2025 Oracle federal
  EHR outage, UK e-gates, NHS supplier incidents and the Oct 2026 PHP2Shell takedowns).
- KonBriefing cyber-attack lists (USA and worldwide) for 2026 candidates.
- Wikipedia event pages, "year in country" pages (2024 Indonesia, 2025 South Korea, 2026 UK,
  2026 US) and ransomware-group pages (LockBit, Conti, Hive, Rhysida, Ryuk).
- Comparitech government and healthcare ransomware trackers for downtime figures.
- Targeted searches where possible: IRS 2016/2018, CBP 2017/2019, census 2016, register to vote
  2016, California DMV 2016, MedStar, Allscripts, LabCorp, Louisiana 2019, unemployment 2020,
  UHS, CommonSpirit, Oakland, Berlin 2026, hospital sweep for autumn 2026.
- Year-end roundups as such were mostly unreachable (CRN/Network World are cloud-focused; HIPAA
  Journal and Becker's roundups were blocked or not found without search).

## Known gaps (not recorded because no dated source could be reached)

- Likely severity-3 events not verified: Victoria (Australia) hospitals ransomware Oct 2019,
  Texas 22-municipality attack Aug 2019, New Orleans Dec 2019, SBA E-Tran/PPP crash Apr 2020,
  Virginia voter-registration fibre cut Oct 2020, myGov crash Mar 2020, Brazil STJ Nov 2020,
  ConecteSUS Dec 2021, AIIMS Delhi Nov 2022, Vanuatu Nov 2022, Montenegro Aug 2022, South Korea
  local-government network failure Nov 2023, Südwestfalen-IT Oct 2023, Kenya eCitizen Jul 2023,
  PhilHealth Sep 2023, Fulton County Jan 2024, RIBridges Dec 2024, SSA website outages 2025.
  2018-2020 are the thinnest years (3 sev 3-5 each) partly for this reason.
- 2016-2019 small hospital and county ransomware cases were not hunted (sev 2), so sev-2 counts
  for those years understate reality.

## Overlaps and judgment calls

- NotPetya (2017-06-27) is recorded here as public (Ukrainian government) with also commerce,
  finance, aviation; the commerce agent will probably record the same incident for Maersk.
- WannaCry is recorded once, as global, also commerce.
- Tietoevry (2024-01-19) and PHP2Shell (2026-10-22) are recorded as public with also cloud;
  the cloud agent may record them too.
- CBP, UK e-gates and Indonesia's data centre carry also aviation.
- Excluded: Iran war cyberattacks of 2026 (no public-service outage stated), the 2026 European
  supermarket-fridge attacks (commerce; the EFS blood-bank attempt caused no outage), the
  Sept 2023 UK e-gate closure (Home Office called it routine maintenance), ATF 2026 and
  Paraguay 2025 (data theft, no outage), Stryker 2026 (manufacturer, commerce), data breaches.
- KonBriefing is cited as a second source on three 2026 records next to an official source.
- Some sev-2 dates are the disclosure date when the attack date was not given (Lurie 2024-02-01,
  Washington courts 2024-11-03, ChipSoft 2026-04-08). The May 2023 e-gates date (2023-05-26) is
  the Friday of the bank-holiday weekend named by the only source reached.
- UK e-gates 2024-05-07 is rated 3 (about 4.5 hours, delays not a halt), in line with the CBP
  and 2023 e-gates failures, although the brief lists it as a headline example.
- Helper used: a small validating append script in the session scratchpad (not part of the
  output).
