# Update 2026-12-24: aviation, telecom, public

Output: `update-2026-12-24-aviation-telecom-public.jsonl`, 40 records, 2026-11-08 to 2026-12-22.

| sector | sev 4 | sev 3 | sev 2 | total |
|---|---|---|---|---|
| aviation | 0 | 4 | 3 | 7 |
| telecom | 0 | 2 | 2 | 4 |
| public | 3 | 10 | 16 | 29 |

No severity 5. 45 searches; every cited page was opened, and all source URLs answered 200 on 24 Dec.

## Read this before using the counts

- **The severity-2 count for `public` is not comparable with earlier years.** KonBriefing now lists
  about 780 incidents for December 2026 alone, against 26 to 44 a month in the first half of the
  year, and the cyber catalog's file was read as well, so small cases were much easier to find
  than in the first pass. Earlier notes already say to compare years on severity 3 to 5 only.
- The severity 3 and 4 public records are a real cluster: 12 of the 13 are cyberattacks or
  precautionary shutdowns after one (the exception is NSA's patching failure), between 16 November and 21 December.
- Aviation and telecom had an ordinary window once the ground stop of 13 November is set aside:
  no FAA failure beyond single facilities, and no national carrier outage in the US, UK, Australia,
  Germany, France, Japan, Korea or India was found.

## Corrections to older records

```json
{"2026-11-13-faa-telecom-failure-at-air-route-traffic": {
  "cause_note": "an L3Harris technician forced through the installation of a new Juniper router at El Dorado, Arkansas, on a fibre line with an unnoticed fault; the badly configured router flooded the FAA telecom network over a backup copper line and overloaded old routers, disturbing 17 of 22 en-route centres (FAA administrator, preliminary, 1 Dec). L3Harris blames incompatible router types, which the Transportation Secretary rejected",
  "impact": "all US departures halted 4.4 h; operators cancelled about 12,460 flights on 13 Nov, 9,082 of them at major airlines (FAA), with thousands more over the weekend",
  "sources": [
    {"url": "https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers", "publisher": "FAA", "date": "2026-11"},
    {"url": "https://www.nbcwashington.com/news/national-international/faa-leader-congress-nationwide-ground-stop/4189629/", "publisher": "Associated Press (via NBC4 Washington)", "date": "2026-12-01"},
    {"url": "https://www.aljazeera.com/news/2026/11/14/faa-ground-stop-lifted-why-were-us-flights-grounded-and-whats-next", "publisher": "Al Jazeera", "date": "2026-11-14"}],
  "why": "Bedford told the House aviation subcommittee on 1 Dec that a first attempt on 21 Oct failed and the technician 'ultimately forced it through' on 13 Nov: https://www.opb.org/article/2026/12/02/faa-head-details-causes-behind-november-national-ground-stop/ . L3Harris's account: https://airlinegeeks.com/2026/12/01/l3harris-incompatible-network-routers-triggered-atc-shutdown/ . Duffy's rejection, 2 Dec: https://aerocorner.com/news/duffy-senate-ground-stop-testimony/ . The FAA page gives the cancellation figures. cause stays 'change', severity stays 5; the FAA calls the finding preliminary."}}
{"2026-10-22-cyberattack-takes-university-hospitals-cleveland-digital-systems": {
  "duration_h": 384,
  "impact": "21-hospital system's patient portal, online billing and other digital services offline from 22 Oct; MyChart back on 7 Nov with some features limited; hospitals stayed open",
  "why": "UH said on 7 Nov that MyChart was back and that this 'is the sign that UH has recovered': https://www.news5cleveland.com/news/local-news/we-follow-through/uh-mychart-back-up-and-running-reportedly-recovered-from-cybersecurity-incident and https://www.cleveland19.com/2026/11/07/mychart-back-online-university-hospitals-after-cybersecurity-incident/ . 16 days; UH added that it was still working to be 'fully restored'."}}
{"2026-11-04-ransomware-takes-down-queens-public-library-computers": {
  "duration_h": 456,
  "impact": "services down across 66 branches serving 2.3 million residents; 'virtually all' public-facing services restored on 23 Nov; branches stayed open",
  "why": "library's own release of 23 Nov: https://www.queenslibrary.org/about-us/news-media/blog/6893 ; also https://qns.com/2026/11/library-restores-services/ . 19 days."}}
{"2026-11-16-united-airlines-weight-and-balance-system-outage": {
  "start_utc": "2026-11-16T21:02Z",
  "why": "first crew report of missing final weights about 16:02 ET: https://aerocorner.com/news/united-system-outage-weight-balance-departures/ . Cause still unknown: United has not said what failed, and no later explanation was found."}}
```

- **PHP2Shell, 2026-10-22: no change.** No source gives an end date. Officials said the same day that
  services were already 'coming back online' and would not publish a list
  (https://www.irishnews.com/news/uk/thirty-two-government-services-offline-amid-php-cybersecurity-issue-O6JFFFT5PFI55KCYNZ4IOGS254/).
  `duration_h` stays empty.
- UNM Health, 2026-10-26: the ransomware group BYOD claimed the attack
  (https://www.bleepingcomputer.com/news/security/unm-health-ransomware-attack-disrupts-patient-care-surgeries/). Optional for `cause_note`.

## Older events missing from the catalog

Found on the way, but they started before the window, so they are here and not in the JSONL.

```json
{"date":"2026-10-16","start_utc":"2026-10-16T04:00Z","duration_h":8,"title":"Data network fault halves Italy's air traffic control capacity for most of a day","sector":"aviation","also":["telecom"],"orgs":["TIM","ENAV"],"services":["ENAV data transmission network"],"region":["IT"],"cause":"network","third_party":true,"cause_note":"faults on the data network that serves air traffic control; the transport minister named its operator TIM; no attack","severity":3,"dd_peak":null,"impact":"Italian airspace capacity cut to 50% from 06:00 local time until early afternoon; delays and cancellations at Rome, Milan, Naples, Bari and Lamezia Terme","summary":"A fault in the data network behind Italian air traffic control forced provider ENAV to halve traffic nationwide on 16 October. Rated 3, not 4, because no national count of cancellations was published.","sources":[{"url":"https://www.enav.it/node/18704","publisher":"ENAV","date":"2026-10-16"},{"url":"https://www.ansa.it/sito/notizie/economia/2026/10/16/caos-nei-cieli-italiani-cancellazioni-e-ritardi-per-i-voli_d9146593-74cc-47ae-9c1f-a00c71879b3f.html","publisher":"ANSA","date":"2026-10-16"},{"url":"https://aerocorner.com/news/italy-enav-data-network-fault-flight-delays/","publisher":"AeroCorner","date":"2026-10-16"}]}
{"date":"2026-10-12","start_utc":"2026-10-12T14:10Z","duration_h":10.6,"title":"Cut fibre line stops flights at Raleigh-Durham for most of a day","sector":"aviation","also":[],"orgs":["FAA"],"services":["Raleigh-Durham tower and approach communications and automation"],"region":["US"],"cause":"network","third_party":false,"cause_note":"a contractor hired by the FAA cut a fibre line near the tower during a plumbing repair","severity":3,"dd_peak":null,"impact":"repeated ground stops and arrivals capped at 10 an hour; 266 delays and 47 cancellations","summary":"Raleigh-Durham lost air traffic communications and automation when a fibre line was cut on 12 October, and stayed under FAA restrictions for nearly 11 hours.","sources":[{"url":"https://www.wral.com/news/local/raleigh-durham-international-airport-ground-stop-equipment-october-2026/","publisher":"WRAL","date":"2026-10-13"},{"url":"https://aerocorner.com/news/rdu-ground-stop-fiber-line-cut-faa-tower-outage/","publisher":"AeroCorner","date":"2026-10-13"}]}
```

- Northern Territory (Australia) government network, on or about 8 October: phones and digital
  systems of police, health, education and other departments out for about 12 hours; would be
  `public`, 3. One source, exact day not stated:
  https://www.itnews.com.au/news/nt-government-recovers-from-lengthy-network-outage-629518
- Leads only, not checked: MTN Nigeria 2026-10-08 (five states), Orange France 2026-10-21
  (about 12,000 user reports).

These suggest that October 2026 is under-covered for aviation in the current catalog.

## Overlaps with the other parts

- **IndiGo, 2026-12-13** is the airline side of the Azure Storage outage. The cloud part has that
  outage and names IndiGo; in a dry run of `merge-research.mjs` on a scratch copy the two merged
  (0.68). My figure (298 cancellations, 51,264 passengers) is the later count of the same day.
- **CSG, 2026-12-17** is filed under `telecom` because cable and satellite customers felt it most;
  it is also a payments outage. Not in the finance file when I last looked.
- **CGI, 2026-12-08** (state payroll) and **Vimo, 2026-12-10** (insurance marketplaces) are separate
  from the unemployment attacks of the same week, according to the sources.
- The Azure DNS, M365, Ivanti and AWS items are left to the cloud and workplace part; Allstate, Principal,
  Munich Re and Woolworths to finance and commerce.
- `cyber-2026-12-24.jsonl` covers most of the attacks here. The two scales differ: DWP is 4 here and
  3 there, the Czech ministry 4 here and 3 there, Guadeloupe and Pacific Blue Cross 2 here and 3 there.

## Severity calls worth checking

- **DWP 4**: could be argued to 5 (national benefits system, top news for days), but payments, phones and
  Jobcentres kept working.
- **US unemployment systems 4**: one record for a wave of separate intrusions in one week. Dated 4 December
  (StateScoop: 'since Dec. 4'), although New Jersey took systems offline on 2 December.
- **Czech Interior Ministry 4**: same kind of failure as South Korea's Saeol outage of 2023 (4), but only one
  working day was lost.
- **NSA 3**: an internal network, not a public service. NSA called it a 'temporary degradation'. One report
  puts the start on Monday 16 November; the cited ones support 17 November.
- **INIT 3**: transit is rare in the catalog (San Francisco Muni 2016, 2). This one was nationwide
  and lasted three weeks.
- **ANA 3**: flights were not affected; rated for the stop of domestic air freight across Japan.
- **Düsseldorf 2, LAX 2, O'Hare 2**: real halts at large airports, but each under about 1.7 hours.
- **Bell 2**: about four to five hours, but partial, 'brief' in Bell's words, and a low report count.
- **Cook County 2**: weeks long and a very large court, kept at the level used for other courts.
- Borderline for inclusion at 2, first to go if the list should be shorter: Canada's export permits, Portugal's
  IMT, Colorado's app, Luxembourg's cadastre, Libya's LTT.
- Monadnock hospital started on 8 November, two days before the window; it was not in the catalog.

## Thin sourcing

One source only: Japan's care claims system (health ministry), Luxembourg (government), LTT (The Record).
Legistar rests on Granicus's status page and KonBriefing; Axios and Bay City News reported it but refused fetches.
Firmstep rests on Granicus and one council's notice. No newspaper report had appeared by 24 December.
LAX and IndiGo use AeroCorner, an aviation news site that quotes FAA advisories and airline statements, next to
Reuters and The Indian Express. MTN Nigeria never said how many people were affected.

Still open on 24 December, so without `duration_h`: Orlando Health, Myna Portal, DGT, CSG, Firmstep,
AdvancedMD, Omaha, Wyoming, Luxembourg, Guadeloupe, several state unemployment portals.

## Left out, and why

- **Aviation**: O'Hare ground stop of 23 November (staffing); Liverpool airport 16 December (power cut, about an
  hour, small airport); Gibraltar (storm water); Changi, Aena, Ryanair, airBaltic, LOT, Virgin Australia and
  Cathay/Amadeus data breaches (no downtime); storm and snow ground stops.
- **Telecom**: the Lumen, AT&T, Cogent, Zayo and Verizon Business items in Network World (8 to 58 minutes, no
  public effect reported); T-Mobile around Washington DC on 17 December (overnight, about 5,500 reports; the
  similar October outages were left out too); T-Mobile Milwaukee 20 December and AT&T 14 December (local or
  no details); 911 trouble around Cincinnati on 20 November (one outlet, a few hours at night); BT Business
  account portal, offline for days from late November (one outlet, customers could phone); wittenberg-net,
  TOPS and EMCALI (local providers).
- **Public, below the threshold or partial**: FinCEN (the filing site stayed up), UK Atomic Energy Authority and
  the State Department's SHIFTS tool (internal systems), Poland's ePUAP on 10 November and biznes.gov.pl
  on 11 December (one outlet, duration unknown), Lithuanian customs, West Virginia Legislature, San Diego
  court, Australia's Home Affairs ('non-core services'), South Shore Hospital (a few hours), Hospital
  Clínico Universidad de Chile, Clinique Bizet, Ridgecrest hospital, small towns and counties.
- **Planned**: Australian agencies (ASIC, DEWR, ATO) and Greece switching services off as a precaution with notice.
- **Schools and universities**: the catalog holds none for 2016 to 2026, so none were added. The largest candidates
  were Vanderbilt University (9 November, weeks), eClass in Hong Kong (15 December, platform used by over
  800 schools) and Jackson-Madison County schools (30 November). College Board's CSS Profile is the same case.
- Also seen and not added: RIKEN's Fugaku supercomputer, off for weeks from 14 November (research machine).
- Data breaches without downtime: USPS, HMRC, Bell enterprise data, Australia Post, Quest and others.

## Searched with no result in the window

- By name: HealthCare.gov (up throughout), IRS, SSA, Medicare, CBP, DMVs, NHS trusts, UK e-gates, British Airways,
  Lufthansa, KLM, Qantas, Air India, Starlink, subsea cables, UK mobile networks, Optus, Telstra, Rogers, German and
  French emergency numbers, Japanese, Korean and Indian carriers.
- Not by name, only through one general air traffic control search and the November and December archives of AeroCorner, AirLive,
  Simple Flying and AirlineGeeks: NATS, Eurocontrol, Nav Canada, Airservices Australia, DFS, Delhi and Mumbai, and
  American, Southwest, Alaska, JetBlue and Air Canada.
- Not searched: courts and elections offices, HMRC, Services Australia, KPN, Viasat.
- HIPAA Journal, Becker's, Fierce, ISPreview, Digital Health, Healthcare IT News, Reuters and AP refused fetches, so small
  telecom and hospital outages may be missing.
