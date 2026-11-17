# consumer sector: notes

Output: `consumer.jsonl`, 157 records, all `sector: "consumer"`. Snapshot at 19:15 UTC on 2026-11-17.

## Counts

| year | total | sev 2 | sev 3 | sev 4 | sev 5 |
|---|---|---|---|---|---|
| 2016 | 14 | 8 | 4 | 2 | 0 |
| 2017 | 4 | 2 | 1 | 1 | 0 |
| 2018 | 9 | 5 | 4 | 0 | 0 |
| 2019 | 13 | 10 | 2 | 1 | 0 |
| 2020 | 11 | 4 | 7 | 0 | 0 |
| 2021 | 13 | 8 | 3 | 1 | 1 |
| 2022 | 19 | 13 | 5 | 1 | 0 |
| 2023 | 13 | 10 | 3 | 0 | 0 |
| 2024 | 24 | 12 | 7 | 5 | 0 |
| 2025 | 14 | 4 | 9 | 1 | 0 |
| 2026 | 23 | 12 | 9 | 2 | 0 |
| all | 157 | 88 | 54 | 14 | 1 |

By first org: Apple 41, Google 17, Meta 17, X/Twitter 16, OpenAI 11, Microsoft 9 (Xbox,
Skype, LinkedIn, Copilot), Anthropic 6, Reddit 6, Sony 5, Spotify 4, Amazon 4, others 1 to 3.

Apple by year: 2016 7, 2017 1, 2018 1, 2019 5, 2020 3, 2021 5, 2022 7, 2023 3, 2024 4,
2025 1, 2026 4 (2026-02-25 App Store, 2026-08-18 iCloud, 2026-11-10 iCloud, 2026-11-17).

## Search conditions (read this first)

The web-search budget is shared by every agent in the session. It ran out after about 20 of my
searches and only came back briefly a few times. Most discovery therefore came from fetching
hub pages directly and then fetching each article:

- BleepingComputer `/tag/outage/`, all 20 pages (2017 to 2026)
- TechCrunch `/tag/outage/`, pages 1 to 3 (2014 to 2026)
- The Register `/Tag/outage/` (Oct 2023 to 2026)
- MacRumors System Status guide, pages 1 and 2; 9to5Mac `guides/outage` and `guides/icloud-down`;
  9to5Google `guides/outage`
- Wikipedia: Google services outages, 2021 Facebook outage, Facebook (Downtime and outages),
  PlayStation Network, Jake Paul vs. Mike Tyson, Downdetector
- Roundups: Ookla/Downdetector 2024 (cxodigitalpulse, Internet Society Pulse, BGR) and 2025
  (FoneArena, MobileSyrup, techbuzzireland); Total Uptime "What went down in 2017"; a Reuters
  factbox of major tech outages (republished by Interaksyon)
- Apple's System Status data feed, to track today's outage (not cited)

Every source URL was seen in a search result or a fetched page. Most were fetched directly.
The exceptions are a few seen only in fetched Wikipedia reference lists:
The Verge (PSN 2024 and 2025), Mashable (YouTube 2026-02), Reuters/BBC (Meta 2021), Variety,
USA Today/NY Post (YouTube TV) and CNN/USA Today (Netflix 2024).

## Severity conventions used

- Brief scale applied as written. When unsure I picked the lower level and said so in `summary`.
- About one hour, broad: 2. Clearly over an hour, broad: 3. Two hours or more, flagship
  service down for most users, with general-news coverage: 4. Partial or "some users"
  outages lasting many hours: 3. Only Meta 2021-10-04 is rated 5.
- Gaming outages capped at 4 even when very long (Roblox 2021 73 h, PSN 2025 24 h), because
  they are not critical services.
- A Downdetector annual total (e.g. 3.9M for PSN 2025, 11.1M for Meta 2024-03-05) is not a
  peak, so it goes in `impact` and `dd_peak` stays null. `dd_peak` holds only live counts
  quoted by an article.
- Spotify 2025-04-16 and WhatsApp 2025-02-28 rest only on Ookla's year-end report volumes (no
  duration found). They are rated 3.

## Today's Apple outage (2026-11-17), provisional

Apple's status feed (checked at 18:43, 19:06, 19:12 and 19:14 UTC) showed:

- an "iCloud Account & Sign In" issue affecting all users, from 08:45 to 10:25 PST;
- App Store and Apple Music outages from 08:45 PST, cleared between about 10:45 and 11:05 PST;
- iCloud Mail and iCloud.com outages for some users from 11:03 PST, still open at 11:14 PST;
- Apple Business, Apple School Manager and Schoolwork outages from 10:40 PST, also still open.

MacRumors (two articles), 9to5Mac and TechCrunch covered it. It is recorded as severity 3 with
`duration_h: 2.2`, the core outage. It may deserve 4 if the residual iCloud outages ran on or
general news (AP/Reuters) picked it up. Re-check before publishing.

## Known gaps (searches could not be run)

Sev 3+ events I believe exist but could not source in this session:

- **Meta:**
  - 2019-04-14 (Facebook/Instagram/WhatsApp, several hours)
  - 2019-07-03 (images failing about 10 h)
  - 2021-03-19 (WhatsApp/Instagram/Messenger, about 45 min)
  - 2025-04-12 (WhatsApp)
  - Meta outages in 2026 other than 03-03
- **X/Twitter:**
  - 2023-02-08 ("over the daily limit" tweet failures)
  - 2023-07-01/02 (rate-limit / read-limit errors)
  - other 2024 and 2026 X outages
- **Gaming:**
  - PSN and Nintendo eShop, Christmas 2017
  - Steam outages (none sourced)
  - Xbox outages in 2023, 2025 and 2026
  - PSN 2026-05-21 (about 8 h) and 2026-06-05 (Store about 2 h). Both appear only on an
    "is it down" tracker.
  - Nintendo Switch Online
  - Roblox after 2021
  - Fortnite/Epic after 2019
- **AI:**
  - ChatGPT 2025-01-23
  - Gemini outages (none sourced)
  - Claude outages in 2024 and 2025
  - many minor OpenAI status-page incidents in 2026, deliberately left out unless the press
    covered them, to stay consistent with earlier years
- **Apple:**
  - 2020-11-12 OCSP / Big Sur launch slowdown
  - Apple outages in 2017, 2018 and 2025. An AppleInsider piece on a late-night iCloud outage
    (2025-08-09) was found but returned 403.
  - Apple Pay and Siri outages generally
- **Other:**
  - Snapchat (except the AWS-caused 2025-10-20)
  - Discord in 2020, 2025 and 2026
  - Netflix and Spotify in 2026
  - Alexa and Ring after 2019
  - Disney+ launch day 2019-11-12
  - Spotify 2022-03-08

Coverage is thinnest for 2017 (4 events) and for gaming networks and Meta before 2024. 2024 to
2026 look denser partly because the hub pages I could fetch (BleepingComputer, The Register)
cover recent years better. Treat the 2024 to 2026 vs earlier comparison with that bias in mind.

## Deliberately excluded or left to other sectors

- **Cloud/CDN incidents that took down consumer apps belong to `cloud`:**
  - Dyn DDoS 2016-10-21 (Twitter, Netflix, PSN)
  - AWS S3 2017-02-28 (Apple services, Alexa)
  - Cloudflare 2019-07-02, 2020-07-17 (Discord), 2022-06-21, 2025-11-18 (X, ChatGPT), 2025-12-05
  - Google Cloud 2019-06-02 and 2025-06-12 (Spotify, Discord)
  - Google account/auth outage 2020-12-14 (YouTube, Gmail)
  - Fastly 2021-06-08 (Reddit, Twitch)
  - AWS 2021-12-07 (Ring, Alexa, Prime Video) and 2021-12-15 (PSN, Twitch, Hulu)
  - CenturyLink routing 2020-08-30 (Steam, Discord, Hulu)
  - Azure 2024-07-30 (Minecraft) and 2025-10-29 (Xbox, Minecraft)
  - AWS 2025-10-20 (Snapchat, Fortnite, Roblox, Alexa, Ring; Ookla's top outage of 2025)
  - Oracle OCI US-East 2026-03-03/04 (TikTok posting lags)
  - Yandex Cloud drone strikes 2026-10-08
- Gmail, Outlook.com and Proton Mail outages go to `workplace` per the brief. iCloud Mail-only
  outages are kept here with `also: ["workplace"]` because the brief lists iCloud under
  consumer. The workplace agent may want to know.
- Garmin 2020-07-23 ransomware is recorded here (Garmin Connect) with `also: ["aviation",
  "commerce"]`. Check the aviation file for a flyGarmin duplicate.
- Ticketmaster's Taylor Swift presale (2022-11-15) was not recorded. It is ticket retail, so
  it belongs to `commerce` if anywhere.
- Product bugs that broke no service were left out: Garmin watch reboot loop 2025-01-28,
  App Store search bug 2016-05-05. Planned or legal blocks were left out too: Twitter API
  shutdown 2023, Brazil suspension of X 2024, WhatsApp blocks.

## Unsure

- **Meta 2019-03-13:** rated 4 (partial but about 14 h); arguably 5.
- **ChatGPT 2025-06-10:** rated 3 (elevated errors for over 12 h); arguably 4.
- **Xbox 2024-07-02:** rated 3 (over 7 h, Microsoft said "some users"); arguably 4.
- **Twitter 2020-10-15:** rated 3 (tweeting failed globally for about 4 h); arguably 4.
- **TikTok US 2026-01-26:** rated 4. The start date is approximate (TikTok's first statement
  was 26 January). The cause, a winter storm taking out an Oracle data centre, comes from
  The Register; TikTok itself said only "data centre power outage".
- **Apple 2024-04-03:** rated 2 because no duration was found, despite MacRumors calling it a
  widespread outage. It may deserve 3.
- **Facebook 2026-03-03:** BleepingComputer says about 2 h worldwide, The Register about
  3 h, mainly on the web. Rated 2.
- **Severity 2 coverage:** sev-2 events are recorded opportunistically, so their counts are
  not comparable across years.
