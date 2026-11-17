# workplace sector notes (in progress)

Sweep in progress; final counts and doubts are written at the end of the run.

## Working notes
- 2016: no Microsoft 365 event clearly reached severity 3; the year's Office 365 incidents (IMAP Jan, EMEA Feb, EOP Jun, Outlook.com Nov) were partial and are recorded as 2.
- The shared WebSearch budget (200 calls across all sector agents) ran out early in this run and refilled only slowly, so many events were sourced by following links from fetched pages (The Register, Computerworld, CIO, ENow Software's Microsoft 365 outage log, Slack's status pages).
- ENow Software (a Microsoft 365 monitoring vendor) keeps a dated log of Microsoft 365 incidents with incident IDs at https://www.enowsoftware.com/office-365-monitoring-outages (pages 1-11 cover 2020-2026). Used as a source where no news article could be reached; it is a vendor blog, not a news outlet.
- Candidates seen only in the ENow log (no second outlet found, not recorded): 2021-03-18 EMEA M365 issue; 2021-05-10 Exchange mail flow/quarantine (~5 h); 2021-07-29 Germany M365 access via Deutsche Telekom ISP fault (MO273940; telecom event); 2021-10-04 Outlook config change (EX289214/MO289250, ~6 h, scope unknown); 2021-12-15 Outlook/Exchange (EX305722/MO305726, ~2 h); 2022-07-18 Exchange Online/Outlook.com network drops (EX401976/OL401977); 2022-08-10 Cisco Meraki IPS false positive blocking M365 (customer-side); 2022-11-03 M365 networking (MO455301, ~2 h); 2023-06-27 Outlook on the web (EX610644, ~6 h); 2023-06-28 Teams browser (TM612617, ~3 h); 2023-07-18 Exchange send (EX649175, ~2 h); 2024-12-26 M365 intermittent issues.
- Slack 2026 (from slack-status.com calendar): only partial "some users" incidents (e.g. 2026-11-11 ~3.5 h load/login problems, 2026-10-22 18 min real-time disruption, 2026-06-02, 2026-03-26); none confirmed as widely reported, so not recorded.
- Azure-wide events left to the cloud agent (they also hit M365): Azure South Central US 2018-09-04, Azure DNS 2019-05-02, Google Cloud network 2019-06-02 (Gmail/YouTube), Azure DNS 2021-04-01, Azure Front Door 2025-10-29, CrowdStrike 2024-07-19, Azure DDoS 2024-07-30.
