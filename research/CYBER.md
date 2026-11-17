# CURSD research brief: major cyber events, 2006 to today

CURSD asks whether recent outages are business as usual or abnormal. This second catalog asks
the same of **major cybersecurity events**: incidents that caused, or credibly could have
caused, downtime or disruption. It covers **2006-01-01 to 2026-11-17** (20 years), so recent
events (e.g. the Optimizely supply-chain attack disclosed on 2026-11-16) can be judged against
two decades. Consistency over time matters more than volume: include an event from 2008 by the
same rule as one from last week.

Today is **2026-11-17**. Your training data probably ends before mid-2026; read sources for
2026 instead of relying on memory.

## What counts

Include an event when it is a deliberate attack, a compromise, or the mass exploitation of a
vulnerability, AND at least one of these holds:

1. **It took systems down or disrupted operations** (ransomware, wipers, destructive malware,
   DDoS that caused outages, sabotage of industrial control systems), or
2. **It created access or exposure that could have disrupted** important services: supply-chain
   compromises pushing malicious code to many organisations (SolarWinds, Kaseya, 3CX, Optimizely),
   intrusions into critical infrastructure or telecoms (Volt Typhoon, Salt Typhoon), or
   critical vulnerabilities exploited at scale that forced emergency patching or disconnection
   (Heartbleed, Log4Shell, ProxyLogon, Citrix Bleed, the 2024 Ivanti emergency directive).

AND it was reported by a reputable outlet, a government agency or the victim itself.

Exclude: data breaches with no disruption and no national-scale significance; non-malicious
failures (bad updates, misconfigurations: those belong to the outage catalog, e.g. CrowdStrike
2024); kinetic attacks (bombs, drone strikes); minor defacements; individual phishing.

## Record format: one JSON object per line (JSONL)

```json
{"date":"2017-06-27","title":"NotPetya wiper spreads from Ukrainian tax software worldwide",
 "kind":"wiper","disruption":"outage","severity":5,
 "sectors":["commerce","public","finance"],"orgs":["Maersk","Merck","FedEx/TNT","M.E.Doc"],
 "actor":"Sandworm (GRU), per US/UK attribution","actor_type":"state",
 "region":["global"],"duration_h":null,
 "impact":"Maersk lost ~49,000 PCs and 4,000 servers; damages estimated at $10 billion worldwide",
 "summary":"A destructive wiper disguised as ransomware spread through a poisoned update of M.E.Doc tax software and crippled companies worldwide for weeks.",
 "sources":[{"url":"https://...","publisher":"Wired","date":"2018-08-22"}]}
```

- `date`: when the attack or its disruption began (or the public disclosure date if the start is
  unknown; say so in `summary`).
- `kind`: `ransomware`, `wiper` (destructive malware), `ddos`, `supply-chain`, `intrusion`
  (access/espionage with disruption risk), `vulnerability` (mass exploitation of a flaw),
  `sabotage` (industrial control systems), `hacktivism` (when none of the above fits).
- `disruption`: `outage` (systems or services went down), `degraded` (partial disruption), or
  `possible` (no confirmed disruption, but access or exposure that could have caused it).
- `severity` (use these exactly; do not record level 1):
  - **5 Severe**: national or global disruption, or a compromise of critical systems at national
    scale. *Examples:* Estonia DDoS 2007, Ukraine power grid 2015 and 2016, NotPetya 2017,
    WannaCry 2017, SolarWinds 2020, Colonial Pipeline 2021, Kaseya 2021, Change Healthcare 2024.
  - **4 Major**: a major organisation or many organisations disrupted for days, or a critical
    vulnerability exploited at scale with an emergency response. *Examples:* Sony PlayStation
    Network 2011 (23 days down), Shamoon at Saudi Aramco 2012, the Operation Ababil bank DDoS
    2012–13, Heartbleed 2014, Sony Pictures 2014, Atlanta 2018, Norsk Hydro 2019, Irish HSE 2021,
    Log4Shell 2021, Costa Rica 2022, MGM 2023, MOVEit 2023, CDK Global 2024, Jaguar Land Rover 2025.
  - **3 Significant**: a large organisation disrupted for a day or more, a DDoS that took
    important sites down for hours, or a supply-chain compromise reaching many organisations
    without major disruption (Optimizely 2026, if the sources bear that out).
  - **2 Moderate**: smaller or shorter disruption, still reported by at least two outlets.
- `sectors`: from the outage catalog's eight: `workplace` (email, work apps), `cloud` (cloud,
  internet plumbing, security vendors), `finance`, `aviation`, `telecom`, `consumer`, `public`
  (government, healthcare, emergency services), `commerce` (retail, logistics, manufacturing,
  energy, utilities, food).
- `actor` and `actor_type` (`state`, `criminal`, `hacktivist`, `insider`, `unknown`): only what
  governments or the victim have publicly attributed, worded as an attribution ("per US DOJ").
- Other fields as in the outage catalog brief (`research/BRIEF.md`): `region` ISO codes or
  `["global"]`, `duration_h` hours of downtime if known, `impact`, `summary`, 1–3 `sources`.
- **Sources: only URLs you actually opened or saw in this session. Never construct or recall a
  URL.** Prefer the victim's or a government's own statement, then major outlets and specialist
  press (Reuters, AP, BBC, Wired, Ars Technica, The Record, BleepingComputer, SecurityWeek,
  The Register, KrebsOnSecurity, CyberScoop, Dark Reading).

## How to research (search is rationed)

The whole session shares a small web-search budget (it is used up right now and refills at about
100 searches an hour for everyone). **Do not rely on search.** Work from structured sources you
can fetch directly, then fetch the articles they cite:

- CSIS, "Significant Cyber Incidents" (a running list since 2006):
  https://www.csis.org/programs/strategic-technologies-program/significant-cyber-incidents
- Council on Foreign Relations, Cyber Operations Tracker: https://www.cfr.org/cyber-operations/
- Wikipedia: "List of cyberattacks", "List of data breaches", "Timeline of computer viruses and
  worms", "List of security hacking incidents", "Ransomware", year pages, and each incident's own
  article with its reference list.
- CISA emergency directives (https://www.cisa.gov/news-events/directives) and joint advisories.
- Specialist press archives and tag pages (BleepingComputer, The Record, SecurityWeek, The Register).

Before adding an event, check the outage catalog `/home/kara/Projects/cursd.karazajac.io/data/events.json`:
if the cyber event caused an outage listed there (same victim, within a few days), add
`"outage_id": "<that record's id>"` to your record.

**Append each event to your output file as soon as you have it** (one line each). Check your own
file for duplicates first. When done, write `<yourfile>.notes.md`: events per year, sources
used, gaps, doubts. Reply with a brief summary. Write nowhere else; no git, no servers.
