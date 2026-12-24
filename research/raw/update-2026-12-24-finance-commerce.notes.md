# Update pass 2026-12-24: finance and commerce

Output: `update-2026-12-24-finance-commerce.jsonl`, 36 events, window 2026-11-10 to 2026-12-24.

| sector | sev 2 | sev 3 | sev 4 | sev 5 | total |
|---|---|---|---|---|---|
| finance | 10 | 9 | 4 | 0 | 23 |
| commerce | 5 | 6 | 2 | 0 | 13 |
| all | 15 | 15 | 6 | 0 | 36 |

Severity 4: digital banking in Ghana (25 Nov), Principal Financial (3 Dec), Transnet's container
terminals (4 Dec), Woolworths Australia (8 Dec), Caixa Geral de Depósitos (19 Dec), digital banking
in Bangladesh (20 Dec).

## Read this before using the counts

- **33 of the 36 are attacks or security shutdowns.** 29 are recorded as `cyberattack`. Four more are
  `unknown` because nobody confirmed an attack: three firms shut down on a security alarm (Kotak,
  thinkorswim, Resy) and one, Erkapharm, is a suspected attack. Only three are ordinary failures:
  Lloyds 27 Nov, CommBank 12 Dec, Schwab 21 Dec.
- The wave is real (Reuters, AP, SecurityWeek and others describe it since early November), but this
  pass also saw attacks better than ordinary faults: the index that filled the most gaps, KonBriefing,
  lists cyber incidents only. Card, till and bank faults without an attack are probably undercounted.
- Six weeks gave more events than most whole years in the catalog. To keep severity 2 comparable, I
  took one only if it hit a national brand or was reported by the kind of source the first pass used
  (BleepingComputer, The Register, The Record, American Banker, national news). Smaller ones found
  only in local press or on a status page are listed under "Left out".

## Compared with the colleagues' files

After the first version I read the colleagues' files, opened the sources that disagreed with mine and
changed my records:

- **Bangladesh** 3 to 4, cause `unknown` to `cyberattack`: on 22 December the central bank named 14
  institutions as attacked, 12 of them banks.
- **Ghana** starts 25 November (Fidelity Bank), not the 27th; the central bank called the attacks
  "largely contained" on 1 December.
- **Pacific Blue Cross** starts 25 November, not the 27th, and lasted more than two weeks.
- **bpost** starts on the evening of 18 December, not the 19th.
- **FreshBooks**: cause `cyberattack`; the company confirmed an attempted attack (Accounting Today).
- **Resy** and **New Look** 3 to 2, to match IHG 2022, NCR Aloha 2023 and Indigo 2023.
- **Added**: The Container Store (a source that opens turned up) and Cegid (about 22,000 businesses at
  Qonto cut off, Thémis Banque's online banking suspended).

Trial merge in a scratch copy with `--reviewed 2026-12-24`: 980 events, `check-events.mjs` passes. Three
of my records join a colleague's, as they should: CSG (telecom), Pacific Blue Cross (public), FreshBooks
(workplace). Mine leads each time, so all three end up under `finance`; change the sector in
`fixes.json` if you prefer theirs.

**Not in the cyber file when I looked (version of 10:35):** Interbank Peru, MeridianLink, New Look, Erie
(21 December), the BankID DDoS, Travis Perkins with B&Q and Wickes.

## First round of checks

The first bundle (10:22) was cut before I had finished, so six of its ids no longer exist: Bangladesh,
Ghana, Orlen, CSG, Pacific Blue Cross and FreshBooks. All six are in the second bundle (10:54), which
matches this file exactly. Worth carrying over from the first round:

- **Principal Financial** to 3: I agree. Mr. Cooper 2023 and UniSuper 2024 are the right comparison.
- **Bangladesh**: the checker found the recovery I was missing (Prothom Alo: 9 of 26 leading banks back
  in limited form by the evening of the 22nd, most banks by the 24th).
- **Orlen**: its title and its source for the Slovak stations (Business Insider Polska) are better than mine.
- **Ghana**: do not carry over "No source gives an end date". Dark Reading, cited in the record, reports
  the central bank saying on 1 December that the attacks were largely contained.

## What was searched

- 47 web searches, all in standard mode (the allowance was about 45), one more failed.
- Status pages: Shopify, Affirm, Dwolla, Coinbase, Kraken, Robinhood, Cash App, Square, Stripe, PayPal,
  Worldpay, Toast, Clover, Wise, Klarna, Plaid, CSG Forte, FreshBooks, MeridianLink, Abrigo, Azupay,
  Swish, Vipps MobilePay, Westpac NZ; plus the collectors' files in `data/status/`.
- Index and tag pages: BleepingComputer (cyberattack, ransomware, outage), The Register (outage,
  banking, payments, retail, security, cyber-crime), The Record, SecurityWeek, TechCrunch, TechRadar,
  PYMNTS, American Banker, The CU Daily, Insurance Journal, Retail Gazette, Grocery Gazette,
  FreightWaves, CBS News tag pages for 24 companies, and the site searches of NOS and the BBC.
- <https://konbriefing.com/en-topics/cyber-attacks.html>: about 1,300 entries for November and
  December 2026, filtered for both sectors. Used as a list of leads only; every record cites reports
  I opened.

**Searched by name, nothing in the window beyond what is recorded or listed below:** Wells Fargo, Bank
of America, Capital One, Citi, Venmo, PayPal, Cash App, Zelle, Fiserv, FIS, Jack Henry, Visa,
Mastercard; Barclays, NatWest, HSBC, Santander, Nationwide, Monzo; RBC, TD, Scotiabank, BMO, CIBC and
Interac (a data incident, no outage); NYSE, Nasdaq, CME, Cboe, LSE, Euronext, Deutsche Börse, Tokyo,
ASX; Walmart, Target, Costco, Kroger, Best Buy, Starbucks, McDonald's; Tesco, Sainsbury's, Asda,
Morrisons; UPS, FedEx, Royal Mail, Evri, DPD. Up to nine names shared one search, so this is weaker
evidence than it looks.

**Not searched by name**, for lack of allowance; they only did not turn up in the indexes: US Bank,
PNC, Truist, Amex, Revolut, TSB, Fidelity, Vanguard, E*Trade, Webull, Binance, Singapore's banks, DHL,
Pix, and the central-bank rails Fedwire, FedNow, CHAPS, Faster Payments, T2 and SWIFT.

## Corrections to older records

Ready for `fix` in `research/fixes.json`:

```json
{
 "2026-10-30-abrigo-pulls-sageworks-lending-platform-used-by": {
  "cause": "cyberattack", "duration_h": 69,
  "cause_note": "unauthorised access to Sageworks, confirmed by Abrigo; an intruder made API calls that may have returned customer data",
  "sources": [
   {"url": "https://status.abrigo.com/incidents/17r7p3z8m38d", "publisher": "Abrigo", "date": "2026-11-03"},
   {"url": "https://www.americanbanker.com/news/abrigo-confirms-data-security-incident-caused-3-day-outage", "publisher": "American Banker", "date": "2026-11-03"},
   {"url": "https://www.bleepingcomputer.com/news/security/fintech-platform-sageworks-taken-offline-after-suspected-cyberattack/", "publisher": "BleepingComputer", "date": "2026-11-02"}],
  "why": "Abrigo told American Banker on 3 Nov that it was a data security incident with unauthorised access, and its notice of 10 Dec (https://www.web.abrigo.com/vendor-update) says the same. Status page: disabled about 11:25 ET on 30 Oct, available again 07:11 EST on 2 Nov, about 69 h; the borrower portal only on 30 Nov (https://status.abrigo.com/incidents/dcdll5mf80mq)"
 },
 "2026-10-23-nyse-american-options-halts-trading-in-some": {
  "start_utc": "2026-10-23T14:17Z", "duration_h": 5.7,
  "impact": "Two matching engines (TXN 4 and 6) covering options on 431 securities, Apple, Chevron and Disney among them, halted from about 10:17 am ET for the rest of the trading day; other exchanges ignored NYSE American quotes; the venue handles about 10% of US equity options volume",
  "why": "Market Briefs, quoting the exchange and Bloomberg (https://www.briefs.co/news/nyse-american-options-halts-trading-on-hundreds-of-stocks/): first notice 10:17 am, and just after 2 pm the two engines were suspended for the rest of the day; 5.7 h runs to the 4 pm close. Finance Magnates confirms engines 4 and 6. Cause still not published. Second-hand source: use with that in mind"
 },
 "2026-11-02-second-refrigeration-hack-wave-hits-supermarkets-in": {
  "title": "Second refrigeration hack wave hits supermarkets in seven European countries",
  "region": ["BE", "LU", "NL", "SE", "FI", "IE", "EE"],
  "why": "BBC (https://www.bbc.co.uk/news/articles/cq1kd1nee80eo) counts seven countries and adds the Netherlands; BleepingComputer counts more than 115 stores. No source gives an end, so duration_h stays empty"
 },
 "2026-10-11-hack-of-refrigeration-controllers-spoils-food-at": {
  "impact": "About 700 supermarkets and other shops hit overnight; fresh and frozen stock discarded, at least 15 fires; losses of tens of millions of euros",
  "why": "French government figures of 9 Nov (https://www.bleepingcomputer.com/news/security/france-blames-iranian-hackers-for-supermarket-attacks-that-sparked-fires/). The record still says hundreds of stores and several million euros"
 }
}
```

Checked, no change proposed:

- **2026-11-16 Chase/Zelle.** Chase has published nothing beyond "a software bug in an on-premise
  hardware system". Cyber Security News says CNN had a source who blamed an update to Chase's systems;
  I could not open the CNN report, so `software` stays. Start times differ: WIRED about 9:30 am ET,
  CNBC 11:30 am.
- **2026-11-10 Westpac.** Cause still unknown. A payment firm's status page gives Westpac's own times:
  start 15:48 AEDT, instant payments cut off at 17:35, resolved 23:09 "aest"
  (<https://status.azupay.com.au/incidents/4h2rkm0tg8w9>). Fits the record.
- **2026-11-06 shinkin banks.** `hardware` stands. unwire.hk, citing Japanese media, adds that the
  joint system had been updated in mid-October and the operator suspected communications equipment
  failing after it. No final report found.
- **2026-11-17 Schwab website.** Nothing further published.
- **2026-10-11 Ahold Delhaize.** Optional: the group expects 200 to 250 million euros of lost sales in
  the fourth quarter and says most of the disruption lasted two weeks (SecurityWeek, 6 Nov).

## Left out, and why

**No news report found, status page only**
- Shopify, 23 Nov: checkout and tills failed worldwide 17:40-17:57 UTC, card readers until 18:28.
  Shopify has since taken the incident off its page (the address leads to the front page); copies
  remain at <https://pulsetic.com/status/shopify/incidents/167928/>. A report would make it a 2, like
  the 21-minute Shopify outage of 2023.
- Visa authorisations, 1 Dec 01:55-04:08 UTC (Cyber Monday evening in the US): Worldpay only; Stripe
  shows nothing. PayPal checkout, 16 Dec: credit payments for a few US merchants.
- Affirm 11 Dec, Dwolla 17 Dec, Coinbase 1 Dec (one coin), Wise 20 Dec (11 minutes), MobilePay 27 Nov
  and 12 Dec, ANZ instant payments 19 Dec, card payments in Finland 10 Dec.

**Complaint counts only, not confirmed by the company**
- Amazon and Kohl's on Black Friday (IBTimes AU). Amazon would belong to `consumer`.

**Partial or small**
- NAB, 18 Dec: balances and history missing for some customers for about four hours (Reuters). The
  first pass left out similar NAB incidents.
- Cathay United Bank (Taiwan), 20 Dec: web banking only. Olympus Insurance, eDOC,
  CU\*Answers clients, Kontist, PayCenter, Bank of Khyber, MiDinero, Banco de la Nación's Págalo.pe,
  iChange: small institutions.
- Coto (Argentina) online shop, YPFB (Bolivia) invoicing at fuel stations, Livorno port, Galliker,
  McPherson's, Bon Group, Hugendubel, Velux, Afterbuy, LCBO online orders, Peninsula Energy's uranium
  plant: severity 2 at most, mostly local press.
- Osaki Electric (Japan), 18 Nov: smart-meter production stopped at three sites for more than a week. One
  trade outlet (<https://industrialcyber.co/threats-attacks/osaki-electric-ransomware-attack-disrupts-smart-meter-production-raising-supplier-continuity-concerns-across-asia-pacific/>).
- Equinor, 17-20 Nov: internal IT and e-mail; no effect on customers or production.

**Data stolen, no outage**: Huntington, Hargreaves Lansdown, AJ Bell, Voya, Coles, Australia Post,
USPS, DHL, Nestlé, Foxconn, DoorDash, Sainsbury's, The Range, Interac. MetLife's portals were down for
less than a day.

**Not an IT failure**: UniUni stopped deliveries on 16 Dec (drivers and money). PayNet's cap on DuitNow
transfers in Malaysia is a limit, not an outage.

## Gaps before the window

Not in the catalog; seen in passing. Levels are my first guess.

| Date | Event | Level | Source |
|---|---|---|---|
| 2025-06-07 | Erie Insurance, month-long outage | 3 | <https://beinsure.com/news/erie-insurance-data-breach-disrupts-online-accounts-mobile-app-services/> (background section) |
| 2025-12-01 | Shopify, Cyber Monday: merchants locked out, tills failing for much of the day | 3 | <https://www.nbcnews.com/business/business-news/shopify-cyber-monday-outage-rcna246818> |
| 2025-12-03 | Venmo down for hours in the evening | 3 | <https://fortune.com/2025/12/04/is-there-venmo-outage-service-disruption-payments-sending-money/> |
| 2026-07-11 | TruStage, insurer of US credit unions, many systems down for weeks after an attack | 3 | <https://thecudaily.com/trustage-shares-updated-faqs-on-cybersecurity-incident-system-outage/> |
| 2026-08-12 | Navy Federal app and online banking | 2-3 | <https://thecudaily.com/navy-fcu-experiencing-widespread-service-outage-in-digital-banking-apps/> |
| 2026-09-15 | Sharetec: overheated data centre, 23 credit unions in 14 states without core systems for up to 3.5 days | 3 | <https://www.americanbanker.com/news/overheated-data-center-knocked-23-credit-unions-offline> |
| 2026-09-23 | NAB: internet banking, app, NAB Connect and phones, midday to about 5 pm | 3 | <https://www.abc.net.au/news/2026-09-23/nab-experiencing-digital-outage-across-mobile-online-banking/107187448> |
| 2026-10-15 | Nasdaq: gaps in data feeds from Carteret | 2 | <https://economictimes.indiatimes.com/markets/us-stocks/news/us-stocks-nasdaq-reports-network-disruption-us-equities-data-feeds-impacted/articleshow/134973019.cms> |
| 2026-10-29 | Binance: deposits and withdrawals frozen until 1 November after the 6.3 billion dollar theft (in the cyber catalog, no outage record) | 3-4 | <https://techcrunch.com/2026/11/01/binance-resumes-withdrawals-following-6-3-billion-breach/> |
| 2026-11-08 | BrickLink (Lego) offline for days | 2 | <https://www.retailgazette.co.uk/blog/2026/11/lego-takes-bricklink-marketplace-offline-after-detecting-unusual-activity/> |

NAB and Erie matter most: both have a December record now, and the larger earlier outage is missing.
Four more finance gaps are in the fill part's notes: Nedbank, BBVA, Banco do Brasil and Santander.

## Doubts worth a second look

- **Ghana** (4): sources disagree on the start. Dark Reading has Fidelity Bank failing from 25 November,
  Graphic Online all five banks from the 27th. No `duration_h`: "largely contained" on 1 December is not
  "restored", some outages ran on, and Wise still listed transfers to Ghana as paused on 24 December.
- **Bangladesh** (4): the closest call. bdnews24 and UNB count more than two dozen banks, Prothom Alo says
  almost all for a day (<https://en.prothomalo.com/bangladesh/ux3s1e8pl0>), the government says there was
  no widespread disruption. The cyber file dates it 15 December, when Sonali Bank stopped (The Daily Star
  says the 17th); I date the mass shutdown, the night of the 20th.
- **Shutdowns on a security alarm** stay `unknown` when no attack was confirmed: Kotak, thinkorswim, Resy.
  Change them together if you count such cases as `cyberattack`.
- **Caixa Geral de Depósitos**: expected back by 23 December; I found no report that it was.
- **B&Q, Wickes, Travis Perkins** is one record because they were down together and one gang claimed all
  three. Only Travis Perkins confirmed an attack.
- **CSG** could be 4 (more than 900 client companies), but I found no Reuters or AP report and services
  other than billing ran on. **Interbank** and **Kotak** are at the 3/4 line as well.
- **Allstate, Munich Re/ERGO**: 3 because phone and other channels kept working.
- **New Look**: 2, though Victoria's Secret in 2025 (three days, a much larger chain) is a 3.
- **Orlen**: 3 like Suncor 2023 and the Iranian petrol stations of 2023; the 30 hours run from Thursday
  morning (LRT) to Friday afternoon, when all depots worked. Not fully back on 22 December.
- **Levels against the cyber file**, whose scale differs: Caixa Geral 4 here and 3 there; Orlen 3 and 4;
  AGCO and Pacific Blue Cross 2 and 3.
- Insurers are not named in the brief; I put them in `finance`.
- One source only: The Container Store, Erkapharm. The brief wants two outlets for a 2, and for The
  Container Store I have The Record alone (the company's own notice would not open): first to go.
- **Erie**: 21 December is the date of disclosure; when the services went down is not public.

## Leads for other sectors

Not checked: Boots Online Doctor (14 Dec, in no file) and Canadian Blood Services (21 Dec, in the cyber file
but in no outage file). The other leads I had (Vimo, CGI, INIT, ANA Cargo, BT Business, FinCEN) are
recorded or were left out on purpose by the aviation, telecom and public part.
