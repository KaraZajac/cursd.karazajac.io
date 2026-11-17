# Sector notes: `public` (government services and healthcare)

Draft; final counts are added at the end of the run.

## Severity rules used for consistency

- Single hospital, small city/county, single regional NHS trust, back-office or specialised
  national service (court noticing, FEC filing): 2, even when widely covered.
- Multi-hospital health system down for days, large city (Atlanta, Baltimore, Dallas, Oakland,
  St. Paul), a state government, a national agency system down for about a day or more outside
  its peak, or a nationwide CBP processing failure lasting hours: 3.
- Very large health systems (100+ hospitals) down across the chain, a national system failing at
  its peak (IRS on Tax Day), nationwide collapse of a public service (2020 unemployment sites,
  NHS 111), or a whole national service down for days with mostly national coverage (Costa Rica,
  Indonesia, Korea's NIRS fire): 4.
- Whole-country critical service down with top international coverage (WannaCry/NHS, Ireland
  HSE, Change Healthcare) or a cross-sector global attack (NotPetya): 5.
- Ransomware dates are the date systems went down or the attack was detected, not the date of
  the first intrusion.

## Sources and method

The shared web-search budget (200 calls for all sector agents, refilling about 100 per hour) was
exhausted early and only intermittently available afterwards, so most of the sweep used direct
page fetches instead of search:

- BleepingComputer tag listings `tag/healthcare/` pages 1-11 (Oct 2020 to Nov 2026) and
  `tag/government/` pages 1-10, then the individual articles.
- KonBriefing cyber-attack lists (USA and worldwide) for 2026 candidates; every 2026 event was
  then checked against an official statement or news article.
- Wikipedia event pages (Atlanta 2018, Baltimore 2019, HSE 2021, Waikato 2021, Costa Rica 2022,
  St. Paul 2025, ANCPI 2026), "year in country" pages (2024 in Indonesia, 2025 in South Korea,
  2026 in the UK, 2026 in the US) and ransomware-group pages (LockBit, Conti, Hive, Rhysida).
- Comparitech's government and healthcare ransomware trackers for downtime figures.
- Targeted searches when the budget allowed (IRS 2016/2018, CBP 2017/2019, MedStar, Allscripts,
  LabCorp, Louisiana 2019, unemployment 2020, UHS, CommonSpirit, Oakland, Berlin 2026).
