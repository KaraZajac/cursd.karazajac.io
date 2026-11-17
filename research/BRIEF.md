# CURSD research brief: the outage catalog

CURSD (Cyber Uptime Reliability Standard Disruptor) asks one question: **are the
recent outages (FAA, banks, Apple, Outlook/Microsoft and others) business as usual,
or abnormal?** To answer it we need a consistent catalog of notable outages from
**2016-01-01 to today (2026-11-17)**, so recent weeks can be compared with the
previous ten years. Consistency over time matters more than volume: the same kind
of outage must be included whether it happened in 2016 or last week.

Today is **2026-11-17**. Your training data probably ends before mid-2026, so
search for everything in 2026 instead of relying on memory, and be especially
thorough for **August to November 2026**. Recent examples you must not miss if they
fall in your sector: the FAA nationwide ground stop of 2026-11-13 (telecom failure),
the global Microsoft 365/Outlook outage of 2026-11-12/13 (EX1550543, about 140,000
Downdetector reports), the iCloud outage of 2026-11-10, Westpac's outage of
2026-11-10, the western-Japan banking outage of 2026-11-06, an FAA East Coast halt on
2026-09-21, and a Google Cloud outage that hit UK banks in October 2026.

## What counts as an outage

Include an event when ALL of these hold:

1. A digital service, IT system or communications network failed or was badly
   degraded **without being planned** (a planned change that overran into a widely
   reported failure counts, e.g. TSB's 2018 migration).
2. Real users or operations were disrupted (people could not log in, pay, fly,
   call, send mail...).
3. At least one reputable outlet or an official source reported it.

Cyberattacks count **when they took systems down** (ransomware shutdowns, DDoS
outages, wipers). Data breaches without downtime do not.

Exclude: outages caused only by power-grid failures, storms, fires or earthquakes
(unless the story is an IT system failing, e.g. a data-centre power failure taking
down an airline's systems counts); staffing shortages and strikes (e.g. ATC staffing
delays); scheduled maintenance; product bugs that broke no service.

## Severity (use these levels exactly; do not record level 1)

- **5 Severe**: many organisations, millions of people, or a whole country's critical
  service disrupted for roughly 4+ hours (or a nationwide halt of a critical system);
  top national/international headline. *Examples:* CrowdStrike Falcon update
  2024-07-19; Facebook/Instagram/WhatsApp 2021-10-04 (~6 h); AWS us-east-1 2025-10-20
  (~15 h); Rogers Canada 2022-07-08 (~19 h incl. Interac and 911); AT&T wireless
  2024-02-22 (~11 h nationwide); FAA NOTAM failure 2023-01-11 (first nationwide ground
  stop since 9/11); FAA nationwide ground stop 2026-11-13.
- **4 Major**: a flagship service or major national system down or badly degraded for a
  large share of its users, nationally or globally, for ~2+ hours, OR shorter but
  extremely broad (Fastly 2021-06-08, ~1 h, took down many top sites); covered by
  general national/international news (AP, Reuters, BBC, CNN...). *Examples:*
  Microsoft 365 global outage 2026-11-12; Azure Front Door 2025-10-29; Google Cloud
  2025-06-12; Delta 2016-08-08 (2,100 cancellations); British Airways 2017-05-27;
  Visa Europe 2018-06-01; Cloudflare 2025-11-18.
- **3 Significant**: a broad outage of a major service lasting ~1+ hour, or a regional or
  partial outage lasting many hours; covered by several major outlets or top trade
  press. *Examples:* a multi-hour Outlook or Teams outage; iCloud 2026-11-10 (~1.5 h);
  a large bank's app/online banking down for most of a day; equipment failure forcing
  ground stops at a major airport (Newark 2025-04-28); a ransomware shutdown of one
  large company's operations.
- **2 Moderate**: a short (< 1 h) or partial outage of a major service, or a significant
  outage of a smaller or regional service, reported by at least two outlets.

When unsure between two levels, pick the lower one and say why in `summary`.

## Sectors (one primary `sector`; list others hit in `also`)

| id | covers |
|---|---|
| `workplace` | email and work apps: Microsoft 365 (Outlook, Exchange Online, Teams, OneDrive, SharePoint, Microsoft account/Entra sign-in as experienced by M365 users), Google Workspace and Gmail, Yahoo/AOL Mail, Slack, Zoom, Webex, Salesforce, Atlassian, Dropbox, Box |
| `cloud` | cloud platforms and internet plumbing: AWS, Azure infrastructure (VMs, Front Door...), Google Cloud, Oracle, IBM, Cloudflare, Fastly, Akamai, DNS (Dyn), CrowdStrike and other security/identity infrastructure (Okta), GitHub, BGP/routing incidents |
| `finance` | banks and credit unions, card networks (Visa, Mastercard, Amex), payment apps and processors (PayPal, Venmo, Cash App, Square/Block, Stripe, Zelle, Fiserv, FIS, Jack Henry), central-bank and interbank rails (Fedwire, FedACH, FedNow, CHAPS, Faster Payments, TARGET2, SWIFT, Interac, UPI only if internationally reported), exchanges and brokerages (NYSE, Nasdaq, CME, LSE, Robinhood, Schwab, Fidelity, Coinbase), ATM networks |
| `aviation` | FAA systems (NOTAM, ERAM, STARS, TRACON/ARTCC radar and radio, FAA telecom), ground stops caused by equipment/system failures, other air-navigation providers (NATS, Eurocontrol, Nav Canada, Airservices Australia), airline IT (reservations, check-in, crew scheduling, dispatch), airport systems (check-in/baggage platforms, e.g. Collins MUSE) |
| `telecom` | mobile carriers, cable and broadband ISPs, landline, 911/999/000 emergency-call outages, satellite internet (Starlink, Viasat), undersea-cable failures with major impact, national carriers abroad (Rogers, Optus, Telstra, BT, O2...) |
| `consumer` | Apple (iCloud, App Store, iMessage, FaceTime, Apple Pay, Apple Account, Siri, Music), Google consumer (Search, YouTube, Maps, Home/Nest), Meta (Facebook, Instagram, WhatsApp, Messenger), X/Twitter, TikTok, Snapchat, Reddit, Discord, Netflix, Spotify, gaming networks (PlayStation Network, Xbox, Steam, Nintendo, Roblox), Amazon retail/Alexa/Ring, AI assistants (ChatGPT, Gemini, Claude) |
| `public` | government and public services (IRS, SSA, state unemployment/DMV systems, CBP/border and passport systems, UK and other government systems), healthcare (hospital EHR outages, Change Healthcare, NHS suppliers), emergency services other than call routing |
| `commerce` | retail and point of sale (McDonald's, Target, Starbucks, supermarkets), logistics and shipping (Maersk, FedEx, UPS, ports), car dealers (CDK Global), manufacturing (Jaguar Land Rover), energy and pipelines (Colonial Pipeline), food distribution (UNFI) |

Gmail and Outlook.com consumer mail go in `workplace` (email). Classify by what failed
and what the public experienced: an Azure AD failure that broke Outlook and Teams sign-in
is `workplace` with `also: ["cloud"]`; an Azure region failure that took down many
customers' sites is `cloud`.

## Record format: one JSON object per line (JSONL)

```json
{"date":"2024-07-19","start_utc":"2024-07-19T04:09Z","duration_h":12,
 "title":"CrowdStrike Falcon update crashes 8.5 million Windows machines",
 "sector":"cloud","also":["aviation","finance","public","commerce"],
 "orgs":["CrowdStrike","Microsoft"],"services":["Falcon sensor","Windows"],
 "region":["global"],"cause":"change","third_party":false,
 "cause_note":"faulty Channel File 291 content update",
 "severity":5,"dd_peak":null,
 "impact":"8.5M Windows devices; thousands of flights cancelled; hospitals, banks, 911 centres hit",
 "summary":"A faulty content update to CrowdStrike's Falcon sensor crashed Windows machines worldwide; recovery took days for many organisations.",
 "sources":[{"url":"https://www.crowdstrike.com/...","publisher":"CrowdStrike","date":"2024-08-06"},
            {"url":"https://www.reuters.com/...","publisher":"Reuters","date":"2024-07-19"}]}
```

- `date`: start date (UTC when known, otherwise the local date). Required.
- `start_utc`: `YYYY-MM-DDTHH:MMZ` if a source gives a start time, else `null`.
- `duration_h`: hours from start until service was broadly restored (number), else `null`.
  Multi-day recoveries: count until most users had service back.
- `title`: neutral headline, at most 90 characters.
- `orgs`: whose systems failed, current company names (Microsoft, Google, Apple, Amazon,
  Meta, X, Cloudflare, CrowdStrike, FAA, AT&T, Verizon, T-Mobile, JPMorgan Chase,
  Bank of America, Wells Fargo, Capital One...). If a supplier caused it, list the
  supplier first and the affected company second, and set `third_party: true`.
- `services`: the named services that failed.
- `region`: ISO 3166 alpha-2 codes of countries materially affected, or `["global"]`.
- `cause`: one of `change` (a bad update, deployment or configuration change),
  `software` (a bug or latent defect with no known triggering change), `hardware`
  (equipment, incl. data-centre power/cooling equipment), `network` (fibre cuts, BGP, DNS,
  telecom links), `capacity` (overload, traffic surges), `cyberattack`, `power`
  (utility power), `unknown`. Use `unknown` unless a source states the cause.
- `third_party`: true when a supplier's failure caused it.
- `dd_peak`: peak Downdetector report count if a source quotes one (number; US figure
  if several), else `null`.
- `impact`: short quantitative impact note.
- `summary`: one or two plain sentences.
- `sources`: 1 to 3 sources. **Only URLs you actually saw in search results or fetched
  in this session. Never construct, guess or recall a URL.** Prefer the company's own
  post-incident report or status page, regulators, then major outlets (Reuters, AP, BBC,
  CNN, NYT, WSJ, Bloomberg, CNBC, Guardian, The Verge, Ars Technica, TechCrunch,
  BleepingComputer, The Register, ZDNet; MacRumors/9to5Mac for Apple; Finextra and
  American Banker for banks; Aviation Week, Simple Flying, FlightGlobal for aviation;
  Light Reading, Fierce for telecom). Avoid content farms and SEO "is it down" sites.
  If you cannot find a reliable source with the date, leave the event out.

## How to search (the part that keeps the catalog consistent)

Do a **year-by-year sweep from 2016 to 2026**. For every year, search the sector's main
services plus "outage" and the year, and look for year-end roundups ("biggest outages of
2019", CRN's annual "biggest cloud outages", Network World, ThousandEyes, Data Center
Dynamics, Ookla/Downdetector annual reports, Wikipedia year and topic pages). Then fill in
details for each candidate event. Do not let one year get much more attention than another
just because it is easier to find.

Aim for **complete coverage of severity 3 to 5** in your sector. Record severity-2 events
you come across, but you do not need to hunt for them.

**Append each event to your output file as soon as you have it** (one line each; use
`python3 -c` or a heredoc with `>>`), so nothing is lost if you run out of room. Check for
duplicates in your own file before appending. Expect roughly 80 to 150 searches and fetches.

When you finish, write a short notes file next to your output (`<sector>.notes.md`): events
per year, the roundups you used, years or services where coverage felt thin, anything you
were unsure about. Then reply with a brief summary (counts per year and severity, doubts).
Do not write anywhere else.
