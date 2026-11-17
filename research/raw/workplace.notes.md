# workplace sector notes (email and work apps)

Output: `workplace.jsonl`, 113 events, 2016-01-01 to 2026-11-17, sorted by date.

## Events per year and severity

| year | events | sev 2 | sev 3 | sev 4 | sev 5 |
|---|---|---|---|---|---|
| 2016 | 8 | 6 | 2 | 0 | 0 |
| 2017 | 8 | 4 | 4 | 0 | 0 |
| 2018 | 9 | 4 | 5 | 0 | 0 |
| 2019 | 12 | 5 | 7 | 0 | 0 |
| 2020 | 13 | 5 | 6 | 2 | 0 |
| 2021 | 10 | 5 | 3 | 2 | 0 |
| 2022 | 8 | 1 | 7 | 0 | 0 |
| 2023 | 11 | 4 | 6 | 1 | 0 |
| 2024 | 5 | 3 | 2 | 0 | 0 |
| 2025 | 17 | 9 | 8 | 0 | 0 |
| 2026 | 12 | 5 | 6 | 1 | 0 |
| total | 113 | 51 | 56 | 6 | 0 |

Severity 4: Azure AD sign-in outage 2020-09-28; Google authentication outage 2020-12-14; Slack 2021-01-04; Azure AD key rotation 2021-03-15; Microsoft WAN change 2023-01-25; global Microsoft 365/Exchange Online outage 2026-11-12 (EX1550543 / MO1550821, ~130,000 Downdetector reports in my sources; the brief says ~140,000). No workplace event reached 5.

By organisation: Microsoft 71, Slack 13, Google 12, Yahoo/AOL 4, Zoom 4, Atlassian 3, Salesforce 3, Cisco Webex 1, Rackspace 1, Box 1.

## How the sweep was done
- I went year by year through Microsoft 365 (Outlook/Exchange Online, Teams, OneDrive/SharePoint, Entra/Azure AD and MFA sign-in, M365 Copilot), Gmail/Google Workspace, Yahoo/AOL Mail, Slack, Zoom, Webex, Salesforce, Atlassian, Dropbox and Box.
- All sector agents share one WebSearch budget of 200 calls. It ran out early in this run and refilled only in short windows, so most events were found through dated listing pages, and then each article was fetched:
  - BleepingComputer outage tag, pages 1-20 (https://www.bleepingcomputer.com/tag/outage/), covering 2017 to 2026. This was the most complete source for Microsoft 365 incidents and their IDs.
  - TechCrunch tags outage (pages 1-4), outages and downtime.
  - The Register's Outage tag (2024-2026 only) and the "More context" links between Register articles.
  - ENow Software's Microsoft 365 outage log (https://www.enowsoftware.com/office-365-monitoring-outages, pages 1-10, 2020-2026). ENow is a monitoring vendor's blog. It is the only source for 2021-03-15 (with ZDNet/BleepingComputer), 2022-07-21 (with BleepingComputer) and a few 2-level items.
  - Official pages: Slack status pages and the Slack engineering blog, Atlassian's PIR, The Register's write-up of Zoom's incident report.
- Roundups used: Core6 (formerly Continuity Software) "19 of the worst IT outages in 2019", TotalUptime "What went down in 2018", UptimeRobot "biggest website outages", Computerworld's May 2023 "sixth Microsoft 365 outage this year", TechCrunch "It was a really bad month for the internet" (July 2019), and the reference lists of the Wikipedia articles on Gmail, Microsoft Azure, Slack and Anonymous Sudan. Some roundups could not be fetched (403 or not found): CRN's annual cloud-outage lists, the ThousandEyes annual reviews and the Medium list of 2016 outages.

## Severity rules applied
- 4: a global outage of a flagship service with general-news coverage (AP, Guardian and similar) lasting about 2 hours or more, or a shorter but extremely broad one (Google authentication 2020-12-14, ~47 min).
- 3: a whole-service or global outage lasting 1 hour or more, or a regional or partial failure of a core function (mail access, messaging, meetings) lasting many hours, covered by top trade press (The Register, BleepingComputer, TechCrunch, Computerworld) or mainstream outlets.
- 2: delays only, one client or protocol (IMAP, OWA, iOS Mail), a single feature (search), a "limited subset" of users, under about an hour, or regional and short.
- Where a case fell between two levels I chose the lower one and gave the reason in `summary`, as the brief asks. Several 3s could arguably be 4 (Salesforce 2019-05-17 and 2021-05-11, Slack 2018-06-27, Zoom 2025-04-16, Outlook 2025-03-01 with 30,000+ reports, Microsoft 365 2026-08-31 with "tens of thousands" of reports and a three-day tail).

## Overlaps with other sectors (same event recorded twice; merge on date and organisation)
- Also in cloud.jsonl: 2020-12-14 Google authentication outage, 2023-01-25 Microsoft WAN change, 2026-07-23 West US network maintenance bug. I kept them here because the public experienced them as Gmail, Teams and Outlook outages; they are marked `also: ["cloud"]`.
- Also in consumer.jsonl: 2017-06-19 Skype three-day outage. Skype is not listed for either sector.
- Left to the cloud agent, which already has them: Azure South Central US 2018-09-04, Azure DNS 2019-05-02 and 2021-04-01, Google Cloud 2019-06-02, Azure Central US 2024-07-18, Azure DDoS 2024-07-30, CrowdStrike 2024-07-19, Azure Front Door 2025-10-09 and 2025-10-29, Google Cloud 2025-06-12. The two AWS outages in December 2021 that hit Slack and Zoom are also cloud events.
- Left to the consumer agent: the consumer Copilot website outage of 2026-09-09 and the Bing/Copilot outage of 2024-05-23.

## Where coverage is thin or uncertain
- 2016-2018: there are few severity-3 Microsoft events. BleepingComputer's tag only starts in mid-2017 and The Register's older pages have no related-article links. The 2016 Office 365 incidents I found were all partial, so they are rated 2. These years could be slightly undercounted compared with 2019 onward.
- 2024 looks low (5 events). I found no major Slack, Zoom or Google Workspace outage that year. A Gmail attachment and Drive upload problem on 2024-08-09 was reported by only one outlet (The Nightly/7NEWS), so it is not recorded.
- Google Workspace after 2021: no major Gmail or Workspace outage turned up on the BleepingComputer, TechCrunch or Register outage listings, but I could not run a dedicated search for each year.
- 2020-08-20 Gmail/G Suite global outage: the only reachable source is The Indian Express (via Wikipedia's Gmail article), so it has no duration. It is rated 3 as a global Gmail outage.
- 2020-08-24 Zoom (first day of school): the start time and duration were not available in the source I could reach.
- Not found or not verifiable, so not recorded: a Yahoo/AOL Mail outage in December 2025 (TechRadar live blog, which would not render), a regional Yahoo Mail outage in the US Northeast on 2026-06-08 (~4 h; Android Authority page blocked), Webex outages after 2018, and Dropbox (no major outage in range found).
- Seen in only one outlet or below the bar, so not recorded:
  - Microsoft incidents listed only in ENow's log: 2021-03-18, 2021-05-10, 2021-07-29 (a Deutsche Telekom ISP fault), 2021-10-04, 2021-12-15, 2022-08-10 (a Cisco Meraki false positive), 2022-11-03 and 2024-12-26.
  - Admin-portal-only incidents, client bugs, and small feature incidents from BleepingComputer: M365 search 2026-08-18, Teams desktop 2026-09-04, Office for the web 2026-06-01, MFA setup 2026-06-01, Teams Free 2026-04-29, Teams call queues 2025-03-03, Jira dashboards 2025-04-16, Trello 2021-09-21.
- Slack in 2026: Slack's status calendar shows only incidents affecting "some users" (for example 2026-11-11, about 3.5 h of load and login trouble), with no press coverage found.
- Some records use ENow, Android Authority, Jang, Messageware or Core6 as a source where nothing better could be reached. URLs taken from Wikipedia reference lists (The Indian Express, The Guardian, AP, The Verge, ZDNet) were seen in fetched pages but some of those sites could not be fetched directly.
- Start times were converted to UTC from US Eastern or Pacific times given in the sources. Where a source gave only an acknowledgement time, that is used and noted.
