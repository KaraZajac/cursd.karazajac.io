# Commerce sector: research notes

Output: `commerce.jsonl`, 108 events sorted by date (retail and POS, logistics and ports, manufacturing and car dealers, energy, food, hospitality and media).

## Events per year (severity 2 / 3 / 4 / 5)

| Year | Total | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| 2016 | 3 | 2 | 1 | 0 | 0 |
| 2017 | 3 | 2 | 0 | 0 | 1 |
| 2018 | 8 | 7 | 1 | 0 | 0 |
| 2019 | 4 | 2 | 2 | 0 | 0 |
| 2020 | 4 | 3 | 1 | 0 | 0 |
| 2021 | 12 | 3 | 4 | 4 | 1 |
| 2022 | 14 | 10 | 4 | 0 | 0 |
| 2023 | 20 | 12 | 7 | 1 | 0 |
| 2024 | 15 | 8 | 5 | 2 | 0 |
| 2025 | 15 | 3 | 9 | 3 | 0 |
| 2026 (to 17 Nov) | 10 | 7 | 3 | 0 | 0 |
| **All** | **108** | **59** | **37** | **10** | **2** |

Severity 5: NotPetya (2017-06-27) and Colonial Pipeline (2021-05-07).
Severity 4: Kaseya/Coop Sweden, JBS, Transnet, Iran fuel cards (all 2021); DP World Australia (2023); McDonald's global POS, CDK Global (2024); M&S, JLR, Asahi (2025).
Causes: 93 of 108 are cyberattacks. Non-cyber failures recorded: Asda 2016, Macy's 2016/2017, Woolworths 2018, Coles 2018, M&S 2018, Walmart 2018, Target 2019 (×2), Ticketmaster 2022, Shopify 2023, Toyota 2023, McDonald's 2024, Sainsbury's and Tesco 2024.

## Treat the year-to-year trend with caution

Do not read the rise from 2016-2020 to 2021-2025 straight off this file. Part of it is real: ransomware shutdowns of companies grew sharply from 2019-2020. Part of it comes from how this file was built:

- The shared WebSearch budget (200 calls across all agents) ran out after about 25 of my searches and stayed empty for most of the session. Short refills came back occasionally, but other agents used them up.
- I therefore swept mostly through fetched index pages: the BleepingComputer `cyberattack` tag archive (pages 1-39, Jun 2020 to Nov 2026), spot pages of the BleepingComputer `ransomware` tag (2019-2024), and The Register `outage` tag (Oct 2023 to Nov 2026). These indexes are strong for cyberattacks from 2020 on and weak before that.
- Non-cyber POS/IT failures and pre-2020 events depend on the few searches I did get, so 2016-2020 and non-cyber retail outages are under-covered compared with 2021-2026.

## Indexes and roundups used

- BleepingComputer tag archives (`/tag/cyberattack/`, `/tag/ransomware/`) and "The biggest cybersecurity and cyberattack stories of 2023". The 2022 roundup URL returned 404.
- The Register `/Tag/outage/` index (2023-2026), which covers non-cyber IT outages too.
- Wikipedia: List of cyberattacks; 2026 French supermarket refrigerator hack; Colonial Pipeline ransomware attack; Kaseya VSA ransomware attack; Jaguar Land Rover cyberattack; JBS S.A. cyberattack; Transnet ransomware attack; CDK Global; 2024 cyberattack on Kadokawa and Niconico; LockBit; Scattered Spider; Conti; REvil; Predatory Sparrow; Garmin; Western Digital; UKG; Blue Yonder; DP World; Asahi Group Holdings; Taylor Swift–Ticketmaster controversy; Norwegian Wikipedia on Norsk Hydro; Dutch Wikipedia on Albert Heijn.
- Retail Dive's technology topic page and The Record's retail tag, used for an Aug-Nov 2026 check. They added nothing new beyond the refrigeration and Ahold stories.
- Early web searches covered 2016-2018 retail/POS (Asda, Macy's, Woolworths, Coles, M&S, Walmart, Target), NotPetya, TSMC, COSCO, Tribune, the 2018 pipeline EDI attack, McDonald's 2024, Sainsbury's/Tesco 2024 and Toyota 2023.

## Source caveats

- Reuters, BBC, Bloomberg, NYT, Wired and the Guardian cannot be fetched with the tools here. For Colonial, Kaseya, JLR, JBS, Transnet, Royal Mail (Reuters), Iran 2021/2022/2023, Kronos, DP World (Bloomberg), Clorox, Blue Yonder, Asahi (Guardian), Ticketmaster and Norsk Hydro (tu.no), some source URLs come from reference lists on Wikipedia pages I fetched in this session. Those URLs were seen, not guessed, but most were not opened one by one. Where I could, each such record also carries a source I fetched directly.
- Several BleepingComputer URLs were taken from tag-archive listings, with the date shown there. Most of the main ones I fetched and read.
- Dates that are the disclosure date, because the start was not public, are noted in `cause_note`: Clorox 2023-08-14, Dole 2023-02-22, Nucor 2025-05-14, Fairlife 2026-07-16, The Works 2022-04-06. Ahold Delhaize USA 2024-11-06 is approximate: The Register said on 12 November that problems had run for a week.

## Classification calls and overlaps with other sectors

I checked the other sector files in `raw/` (read only) and removed four events that are already recorded there:

| Event | Already in | Note |
|---|---|---|
| Garmin, 2020-07-23 | `consumer.jsonl` | |
| Western Digital My Cloud, 2023-04-02 | `consumer.jsonl` | |
| Kadokawa/Niconico | `consumer.jsonl` | Consumer has it as 2024-06-08, severity 3. I would rate it 4: Niconico was down two months and Kadokawa's publishing was disrupted. Its UTC start is 2024-06-07 18:30Z. |
| Docmail, 2026-09-02 | `public.jsonl` | |

- **NotPetya** (2017-06-27) is also in `public.jsonl`. I kept it here because the brief said to record it in commerce. The lead should keep one copy.
- **Possible overlaps**: no other file has these yet, but another sector could claim them.
  - Kaseya VSA/Coop Sweden: could be `cloud`.
  - Kronos/UKG 2021 and Bullhorn 2026: could be `workplace`.
  - Ticketmaster 2022: could be `consumer`.
  - La Poste/La Banque Postale 2025-12-22: could be `finance`.
  - Applus 2021, ELTA 2022 and American Water 2024: could be `public`.

Left to other sectors, not recorded here:

- WannaCry 2017, which halted Renault and Nissan plants; NHS-led, so `public`.
- Google Cloud London, 2026-10-20 (hit Royal Mail, DPD, Screwfix); `cloud`.
- Telstra, 2026-07-08 (payment systems down); `telecom`.
- Change Healthcare pharmacies 2024; DISH 2023; Swissport 2022; Collins MUSE 2025; Minnesota water utilities (Jul 2026); Danish water utility (Dec 2025); FuboTV 2022; RuTube 2022.

## Severity judgment calls

These were close; the summary field explains each one.

- I scored severity 3 rather than 4 where only one company was hit for a short time, or where stores kept trading:
  - Target 2019 (2 h nationwide)
  - Toyota 2022 and 2023 (one-day halt of all Japanese plants)
  - Albert Heijn/Ahold Delhaize 2026 (deliveries down about 12 days, stores open)
  - French fridge hack 2026-10-11 (hundreds of stores)
  - Co-op 2025
  - Norsk Hydro 2019
- Scored 4 rather than 5: CDK Global (about 15,000 dealers for about 2 weeks) and Iran fuel cards 2021 (nationwide, but sales moved to manual).
- COSCO 2018 and CMA CGM 2020 are both 2: ships and ports kept working while office and booking systems were down.
- Asahi 2025 is 4 because most of its 30 plants stopped and shortages followed nationwide.

## Candidates I could not verify

These are known or suspected events where I found no source with a date in this session. They are worth a follow-up search:

- Starbucks US/Canada POS outage, 2019-05-29. Likely severity 3.
- Woolworths (AU) nationwide checkout outage, June 2019. I only confirmed the April 2018 one.
- Tesco website/app outage after an attempted attack, 23-24 Oct 2021. Likely severity 3.
- Sobeys/Empire ransomware, Nov 2022 (pharmacies and stores). Likely severity 3.
- Costco.com Thanksgiving outage, 2019 (severity 2); Kroger card outage, Dec 2019 (2); Loblaws debit outage, Apr 2017 (2); Greggs till outage, Mar 2024 (2, date unclear); Tim Hortons IT outage, 2019.
- Shopify Cyber Monday 2025 issue; UPS/FedEx IT outages. I found nothing for either.
- Non-cyber retail outages in Aug-Nov 2026: no search was possible. The Register's outage index for the period shows none in this sector, but that is not proof there were none.

## Seen but not recorded

- Severity 2 or below and optional: Fujifilm 2021, Olympus 2021, Weir 2021, NEW Cooperative/Crystal Valley 2021, Hellmann 2021, McMenamins 2021, Shutterfly 2021, Palfinger 2021, Konica Minolta 2020, Symrise 2020, Americold 2020/2023, Steelcase 2020, Barnes & Noble 2020, Boyne Resorts 2020, Swatch 2020, Luxottica 2020, K-Electric 2020, Campari 2020, Sixt 2022, Nordex 2022, Knauf 2022, Macmillan 2022, Mizuno 2022, Aurubis 2022, ABB 2023, ScanSource 2023, SD Worx 2023, Simpson 2023, Crown Equipment 2024, AutoCanada 2024, CVS Group 2024, ThyssenKrupp 2024, LKQ 2024, AFP 2024, Caravan and Motorhome Club 2024, Tata Technologies 2025, Masimo 2025, Inotiv 2025, Harrods 2025, Hitachi Vantara 2025, Keio 2026.
- Excluded as data-only or without a usable date:
  - Boardriders, Oct 2019 (no exact date)
  - Pemex, Nov 2019 (company said operations were unaffected)
  - Foxconn North American factories, May 2026 (no attack date)
  - Quantum Systems drones, late Oct 2026 (no exact date; defence)
  - Conpet, Feb 2026 (business systems and website only)
  - Coles, 16 Nov 2026 (stores and online not affected)
  - Maersk data breach, Nov 2026 (no outage)
  - Triton at Petro Rabigh, Aug 2017 (source dates not confirmed)
  - The CISA-reported gas compressor ransomware, 2020 (no incident date)
