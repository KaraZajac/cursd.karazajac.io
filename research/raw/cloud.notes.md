# Cloud sector: research notes

Sector `cloud`: cloud platforms and internet plumbing (AWS, Azure infrastructure, Google Cloud,
Oracle, IBM, OVHcloud, Alibaba, Cloudflare, Fastly, Akamai, DNS providers and registries,
CrowdStrike, GitHub/GitLab, Snowflake, BGP and backbone incidents). The output is in `cloud.jsonl`,
with 78 records, all sourced.

## Events per year and severity

| year | sev2 | sev3 | sev4 | sev5 | total |
|---|---|---|---|---|---|
| 2016 | 4 | 3 | 1 | 0 | 8 |
| 2017 | 5 | 4 | 0 | 1 | 10 |
| 2018 | 1 | 3 | 0 | 0 | 4 |
| 2019 | 1 | 2 | 1 | 0 | 4 |
| 2020 | 1 | 2 | 3 | 0 | 6 |
| 2021 | 2 | 4 | 2 | 1 | 9 |
| 2022 | 1 | 1 | 0 | 0 | 2 |
| 2023 | 1 | 3 | 1 | 0 | 5 |
| 2024 | 3 | 3 | 0 | 1 | 7 |
| 2025 | 4 | 3 | 3 | 1 | 11 |
| 2026 | 5 | 6 | 1 | 0 | 12 |
| all | 28 | 34 | 12 | 4 | 78 |

Severity 5 events: AWS S3 2017-02-28, AWS us-east-1 2021-12-07, CrowdStrike 2024-07-19, and AWS
DynamoDB DNS 2025-10-20.

## How the sweep went: an important caveat

- **The web-search budget ran out.** The 200-call WebSearch budget is shared by every agent, and it was
  exhausted after about 45 of my searches, during the 2018 sweep. After that it only rarely
  refilled. Most sourcing after 2017 therefore came from fetching primary and publisher pages
  directly, never from search engines:
  - the AWS Post-Event Summaries index, plus every summary from 2016 to 2025;
  - the Cloudflare blog's `post-mortem` and `outage` tag pages, and its Radar quarterly disruption
    summaries for Q4 2025 through Q3 2026;
  - Google Cloud's status summary and incident pages;
  - the Azure status history, which showed only the September 2026 PIRs;
  - GitHub's availability reports for August to October 2026;
  - The Register's tag pages: `Outage` (covers Oct 2023 to Nov 2026), `Cloudflare`, `Fastly`, `GitHub`,
    `Google Cloud Platform`, `Azure`, `AWS`, `DNS`, `OVHcloud`, `CenturyLink`, `Microsoft 365`;
  - BleepingComputer's `outage` tag;
  - Data Center Knowledge's history pages for AWS, Azure and Google (dated by their bylines).
- **The planned roundups were unreachable.** CRN's "10 biggest cloud outages" lists never surfaced in
  search (crn.com seems blocked or unindexed), and the ThousandEyes annual reviews return 403. I used
  them only indirectly: Total Uptime's "What went down in 2017" and Analytics India Mag's 2018 round-up.
- **Aggregator pages were used to find leads, never as evidence.** levelui.com (biggest internet
  outages, 2008-2026) and outagecost.com (AWS, Azure, GCP and Cloudflare histories) pointed me to
  events. Every event they suggested was confirmed from a primary or press source before I recorded
  it. The single exception is the LevelUI page, which remains as a secondary source on Google London
  2026-10-20.
- **Recent years are better covered at severity 2.** The Register's outage tag lists everything since
  October 2023, so 2024 to 2026 have proportionally more severity-2 events. Earlier severity-2 events
  are under-counted. **Use severity 3 and above for year-on-year comparisons.** I deliberately did not
  add many more 2025 and 2026 severity-2 items, such as further GitHub incidents and IBM or Oracle
  login failures, to limit the skew.

## Severity rules applied, for consistency

- **Short but broad outages (under about 1 hour):**
  - severity 3 when many big consumer brands failed at once: the Cloudflare outages of 2019-07-02,
    2020-07-17 and 2025-12-05, the Google load balancer 2018-07-17, and Google's Japan route leak
    2017-08-25;
  - severity 4 only when the breadth matched Fastly 2021-06-08: Akamai Edge DNS 2021-07-22 and Google's
    authentication failure 2020-12-14.
- **Zonal or regional outages:**
  - severity 3 when a whole region or zone was out for at least about 6 hours with named customer
    impact or wide coverage, or when the event lasted several days: AWS Sydney 2016, Azure South
    Central 2018, Azure East US 2 in January 2025, Google Paris 2023, and AWS us-east-1 thermal
    2026-05;
  - otherwise severity 2: Azure Japan East 2017, Azure North Europe 2017, Google Frankfurt 2024, AWS
    Tokyo 2019, and Azure West Europe 2025-11.
- **Data-centre power, cooling and battery-fire failures are included** as `hardware`, because the
  story is the IT failing: OVH Strasbourg fire 2021, Alibaba/Digital Realty Singapore 2024, Google
  Paris 2023, and the London heatwave 2022.

## Deliberately excluded (the parent may want to decide)

- **War damage, not IT failures:**
  - AWS Middle East (me-central-1 in the UAE, and Bahrain) data centres hit by drones from 2026-03-01.
    AWS later said some resources were gone for good. Sources: The Register 2026-03-01, 03-02 and
    09-16, and Data Center Knowledge 2026-03-02.
  - Yandex Search and Yandex.Cloud were down for about a week from 2026-10-07 to 2026-10-11 after
    drone strikes. Sources: Cloudflare blog 2026-10-14, BleepingComputer 2026-10-12, and The Register
    2026-11-12.
- **Storms:** a summer storm cut a fibre link in Azure West Europe (The Register, 2023-07-10).
- **Belong to other sectors:**
  - CME Group trading halt from a CyrusOne cooling failure, 2025-11-28 (finance);
  - CenturyLink's 37-hour outage with 911 failures, 2018-12-27 (telecom);
  - the Red Sea and Egypt cable cuts of 2022-06-07 (telecom);
  - Azure AD and MFA sign-in outages (workplace);
  - the Microsoft 365 outages of 2025-10-09 and 2026-11-12 (workplace);
  - Facebook's BGP outage of 2021-10-04 (consumer).

## Cross-sector records the parent may need to deduplicate

- **UniSuper 2024-05-02:** recorded with `sector: finance` and `also: cloud`. A Google Cloud bug deleted
  the fund's private cloud.
- **Google 2020-12-14:** the authentication failure that broke Gmail and YouTube. Recorded as `cloud`
  because the brief listed it for this sector; the consumer and workplace agents may also have it.
- **Records with `workplace` in `also`:** the Azure WAN outage 2023-01-25, Azure Front Door
  2025-10-29, Azure Central US 2024-07-18, and the Azure DDoS outage 2024-07-30 all hit Microsoft 365.
- **Google Cloud and Cloudflare, 2025-06-12:** recorded as one event with orgs `[Google, Cloudflare]`.
  Cloudflare's Workers KV, Access and WARP outage was a knock-on of the Google Cloud failure, so it is
  not counted twice.
- **AWS DynamoDB 2025-10-20 and Google London 2026-10-20:** banks such as Lloyds and Revolut appear
  only in `impact`.

## Candidates I could not source (search budget) — worth a follow-up pass

- **Probably severity 3 or higher:**
  - GitHub, 2018-10-21: 24 hours degraded after a network partition.
  - Azure, 2019-05-02: global DNS delegation outage.
  - Google Cloud load balancing, 2021-11-16: Spotify, Etsy, Discord and Snapchat.
  - Heroku, 2025-06-10: roughly a day-long outage.
  - Datadog, 2023-03-08.
  - Google Cloud Storage, 2019-03-12: Gmail and Photos attachments.
  - Possibly AWS us-east-1 power, 2021-12-22.
- **Unverified claims from the aggregator outagecost.com:**
  - Azure East US, 2026-09-03: said to have taken ChatGPT, Claude, Grok and Copilot down together.
    BleepingComputer reports that ChatGPT and Claude were down that day, but does not mention Azure.
  - AWS us-west-2, 2026-07-24: said to have taken Apple Pay, Reddit, DoorDash, Hulu and PSN offline
    for about 80 minutes. I found no confirming source.
- **Probably severity 2:**
  - Google/MainOne BGP leak, 2018-11-12.
  - AWS: us-east-1 power 2019-08-31, us-east-2 2022-07-28 and 2022-12-05, us-west 2021-12-15.
  - Cloudflare: 2024-06-20, and the 2026-01-22 Miami IPv6 route leak (25 minutes).
  - GitHub 2024-08-14.
  - Azure: Norway East 2025-02-19 and West Europe 2023-10-20.
  - Google us-east5 UPS failure, 2025-03-29.
  - SentinelOne, 2025-05-29.
  - Oracle Cloud identity in Europe, 2025-05-19.
  - IBM Cloud: login failures in June and August 2025, and the AMS3 data-centre fire on 2026-05-07
    (one outlet).
  - Namecheap Phoenix cooling failure, 2026-08-13 (Cloudflare's Q3 2026 summary only).
  - Google Cloud: us-west1 2026-08-20 (2.4 h) and us-central1 2026-09-01 (4.2 h). Both have only
    Google's status page as a source.
  - GitHub's other 2026 incidents: May 27, June 12, August 26, September 13 and October 7.
- **Okta:** I found no Okta service outage that met the bar; The Register's Okta tag has only
  breaches.

## Other doubts

- **Dyn, 2016-10-21 (rated 4):** borderline 5. The actual outage waves totalled about 3.5 hours.
- **Google London, 2026-10-20 (rated 4):** Reuters, via BleepingComputer, linked Revolut's outage to
  it, and Downdetector showed Lloyds, HSBC, Royal Mail and BT. Rate it 3 if UK bank impact proves
  minor.
- **DENIC .de DNSSEC failure, 2026-05-05 (rated 3):** could be 4 if German national coverage is
  confirmed. Sources disagree on the end time: about 3 hours according to Cloudflare and LevelUI, but
  Cloudflare's Q2 summary says normal operation returned at "23:15 UTC on May 6".
- **Azure Central US:** dated 2024-07-18 because it started at 21:56 UTC. The brief calls it 19 July.
- **AWS Post-Event Summaries:** the index shows no publication date, so most use the event date
  listed on that index as the source date. The exceptions are S3 2017 (2017-03-02), December 2021
  (2021-12-10) and October 2025 (2025-10-23).
- **Undated or living pages:**
  - Wikipedia is used once, for CrowdStrike, with the access date as its source date.
  - The LevelUI source on Google London 2026-10-20 is a living page, so its date is the access date.
  - The Azure status history page is dated by its PIR date.
- **Missing values:** some `duration_h` and `start_utc` values are null where sources gave no time;
  I did not fill them from memory.
