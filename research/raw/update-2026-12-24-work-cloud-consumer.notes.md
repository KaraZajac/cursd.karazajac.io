# Update 2026-12-24: workplace, cloud, consumer

Output: `update-2026-12-24-work-cloud-consumer.jsonl`, 18 records, 2026-11-13 to 2026-12-24.
State of knowledge: 2026-12-24, about 15:15 UTC.

| sector | sev 2 | sev 3 | sev 4 | sev 5 | total |
|---|---|---|---|---|---|
| workplace | 2 | 3 | 0 | 0 | 5 |
| cloud | 1 | 1 | 1 | 0 | 3 |
| consumer | 6 | 4 | 0 | 0 | 10 |
| all | 9 | 8 | 1 | 0 | 18 |

A trial merge in a scratch copy of the project passed `check-events.mjs`. Two records join with
colleagues' records, as they should: the Azure Storage outage with IndiGo (aviation) and FreshBooks
(finance-commerce).

## How it was searched

45 web searches, the whole share. The rest was fetched directly:

- Microsoft's post-incident reviews (Azure status history), Microsoft's preliminary report on
  12 November (PDF hosted by next.ink), GitHub's availability report for November
- incident data of AWS, Google Cloud, Google Workspace, Oracle Cloud, NetSuite, Salesforce, Slack, Okta,
  Cloudflare, Zoom, Discord, Reddit, Twitch, Roblox, OpenAI, Anthropic, HashiCorp, GitHub, Dropbox,
  Box, Atlassian, Vercel; the collectors' files for Akamai, Epic, Shopify and Apple
- BleepingComputer: outage tag to 23 December, and every headline from 11 November to 22 December, read for
  shutdowns that were not tagged as outages (that is how such cases get missed)
- The Register: outage, GitHub, AWS, Cloudflare and Microsoft 365 tags; outage tags and month archives of
  Tom's Guide and TechRadar; TechCrunch, 9to5Mac, MacRumors, Data Center Dynamics
- Network World's weekly report (its last week is 7 to 13 December) and Ookla's "What Went Down in 2026"

Not reachable: ThousandEyes, GV Wire, ITV, Cybernews (403 or no answer). Not searched by name for lack
of budget: Nintendo, Akamai, Fastly, CrowdStrike, Perplexity, Grok. Their status pages, where readable,
show nothing large.

## Corrections to older records

Ready for `fix` in `research/fixes.json`. Listed fields replace the old ones whole.

```json
{
 "2026-11-17-apple-account-sign-in-app-store-and": {
  "duration_h": 4.5,
  "impact": "Apple Account and iCloud sign-in failed or were slow from 8:45 a.m. PT, at first for all users; the App Store was disrupted until about noon PT, sign-in, iCloud Mail and iCloud.com until 1:15 p.m. PT, business and school tools until 2 p.m. PT; Apple Stores could not process sales and new iPhones could not be activated; about 2,300 US Downdetector reports for Apple Pay",
  "summary": "An internal Apple update broke Apple Account and iCloud sign-in on the morning of 17 November (Pacific time) and with it the App Store, Apple Music, iCloud Mail and Apple's own shops. Sign-in and mail were back after about four and a half hours; Apple told CBS News that everything was restored by about 5:46 p.m. ET, six hours after the start. Rated 3, like Apple's wider outage of March 2022, although AP, Reuters, CBS and NBC reported it.",
  "sources": [
   {"url": "https://www.techrepublic.com/article/news-apple-outage-icloud-app-store/", "publisher": "TechRepublic", "date": "2026-11-18"},
   {"url": "https://6abc.com/story/apple-joins-parade-technology-hiccups-recent-days/20048749/", "publisher": "Associated Press (via 6abc)", "date": "2026-11-17"},
   {"url": "https://www.macrumors.com/2026/11/17/apple-outage-internal-update/", "publisher": "MacRumors", "date": "2026-11-17"}
  ],
  "why": "Recorded while the outage was still running (2.2 h). Apple's status feed (data/feeds/apple.json) ends sign-in and Mail at 21:15 UTC, the App Store at 20:00 UTC and the business tools at 22:00 UTC; TechRepublic quotes Apple's 5:46 p.m. ET for full restoration."
 },
 "2026-11-12-global-microsoft-365-outage-takes-down-outlookexchange": {
  "impact": "Mailboxes unreachable worldwide through Outlook, the web and mobile clients; Teams calendars, Copilot, Intune, Purview and Power BI affected; over 80% of the gateway servers unresponsive at the worst point; incidents EX1550543 and MO1550821; about 130,000 Downdetector reports at the peak and 3.95 million on the busiest day, the most of any outage of the year to mid-November; UK hospitals moved procedures, Japan's government IT agency received no email and New Zealand paused visa processing; some mail to long-unused consumer mailboxes never arrived",
  "sources": [
   {"url": "https://www.theregister.com/saas/2026/11/16/microsoft-blames-monster-email-outage-on-software-defect-introduced-in-july-fix/5310026", "publisher": "The Register", "date": "2026-11-16"},
   {"url": "https://www.theregister.com/saas/2026/11/23/microsoft-mega-outage-report-reveals-testing-gaps-and-emails-that-never-arrived/5311656", "publisher": "The Register", "date": "2026-11-23"},
   {"url": "https://www.ookla.com/articles/largest-outages-of-2026", "publisher": "Ookla", "date": "2026-12-09"}
  ],
  "why": "Microsoft's final report (The Register, 2026-11-23) confirms the cause, a change deployed in July, and adds the lost mail; Ookla's year-end list (2026-12-09) gives the scale."
 }
}
```

No change needed, checked:

- **2026-11-12 Microsoft 365**: cause and 24 hours stand. Microsoft's own report gives 16:20 UTC on 12 November
  to 16:10 UTC on 13 November, 23.8 hours (https://next.ink/wp-content/uploads/2026/11/PostIncidentReport.pdf).
  Severity: with more than 7 million reports over two days it also fits the wording of level 5. The brief names
  it as an example of 4, so I leave that decision to you.
- **2026-10-20 Google Cloud London**: Google's final account of 4 November matches the record (cable fault, second feed
  open for repairs, generators never got the start signal, batteries empty). The Register, 2026-11-05:
  https://www.theregister.com/off-prem/2026/11/05/when-datacenters-lose-power-generators-should-kick-in-that-didnt-happen-for-google-in-london/5307739
- **2026-10-28 YouTube** and **2026-11-10 iCloud**: nothing published since on cause or end. YouTube's outage is
  not among Ookla's largest of the year, so 2 fits.

## Leads and candidates left out

**Real, but known only from the operator's own status page.** No news report or post-incident report found.

- **Oracle Cloud US East (Ashburn), 2026-12-01 21:31 UTC. The strongest candidate left out.** Power lost at a data centre;
  most services back by 03:54 UTC (6.4 h), the last servers at 19:30 UTC on 2 December. NetSuite's Ashburn customers
  could not log in from 21:45 to 03:30 UTC. If a report turns up: severity 2, perhaps 3.
  (https://ocistatus.oraclecloud.com/api/v2/incident-summary.rss, https://stspg.io/tc2blx19jvs6)
- **Exchange Online, 2026-12-12 14:00 UTC, 13.5 h** (EX1589662): some mailboxes unreachable, mainly North America; only
  a mail-industry blog (smtpedia.com). A 2.4 h one on 10 December and a sign-in loop in the desktop apps
  on 12 December have even less.
- **AWS Tokyo, 2026-11-11 14:46 to 20:31 UTC**: launches and API calls in one zone; running servers unaffected.
  Japanese press not searched.
- **GitHub**: 10, 11, 13 and 25 November, 2, 3 and 7 December. Either under an hour or a small share of requests
  (25 November: 53 minutes, 3.9% of web requests on average). No press. Earlier passes left out GitHub incidents of this
  size. The one to revisit is 2 December (Actions delayed or not starting for 3.7 h), when GitHub's December report
  appears in mid-January. The 11 November one came from a regional Azure Cosmos DB outage.
- **Dropbox** 20 November (all products, 45 min) and 3 December (Replay only); **Atlassian** 23 November (OAuth tokens,
  5.4 h); **Vercel** 19 and 20 December (intermittent); **Box** 13 to 16 December (Office integrations);
  **Shopify** 23 November (checkout, 17 to 53 min); **Salesforce** 6 December (26 instances, 4 h, a Sunday).
- **Apple**: iCloud Mail delays 27 November (6 h, some users); Stocks, Apple Cash and Maps search trifles.
- **OpenAI**: 25 November (elevated errors, mitigated after 1.5 h), 1 December (two blips of 34 and 55 minutes, Tom's Guide),
  7 December, 13 and 14 December. The "20-hour" ChatGPT outage that blogs report for the 13th is a status entry left
  open overnight between two short faults. **Claude**: 16 and 23 November, about 75 minutes each.

**Below the bar or not an outage.**

- Fortnite, 18 November, 38 min: falls inside the PlayStation Network outage of that afternoon and is probably part of it.
- Canonical web services, 11 November: hours, but The Register only, cause unconfirmed.
- N-able Mail Assure and SpamExperts, 17 to 23 November: console and quarantine offline after a break-in, mail flow
  and filtering unaffected, one report (BleepingComputer).
- Rackspace Spot (closed for good after a break-in), Redis (credentials stolen, no downtime).
- Google Search, Gmail and Gemini in Indonesia, 21 December: 164 Downdetector reports.
- Gmail, 17 November: a false alarm that Google denied (TechCrunch).
- A Steam outage "on 24 December" in search results is from 2025.

**Nothing found**: YouTube, TikTok, Snapchat, Reddit, Discord, Roblox, Alexa, Ring, Slack, Zoom, Google Workspace, Google
Cloud, Cloudflare, Okta, and holiday or live-event streaming (Netflix, YouTube TV, Disney+, Hulu, ESPN, Peacock, Prime
Video). The Christmas Day games come after this review; check them next time.

## Older outages missing from the catalog (outside this window, not added)

Found in passing. They matter for the headline: windows that miss them score too low, which makes
the present look rarer than it is.

- **Meta, 2026-06-12**: Facebook, Instagram, WhatsApp and Messenger worldwide, under two hours for Facebook and over three for Instagram, 1.56 million reports, the third
  largest outage of the year (https://www.ookla.com/articles/largest-outages-of-2026,
  https://thenextweb.com/news/meta-outage-facebook-instagram-whatsapp-down). Probably 4. A second Meta outage
  in June is also in Ookla's top ten.
- From the same Ookla list: **Discord** in May (about 767,000 reports) and a second one, **X** twice between January and
  March, **Spotify** on 2026-05-12 (538,000 in Europe), **Amazon** on 2026-03-05, **OpenAI** on 2026-08-06; for finance
  **Nedbank** on 2026-09-25 (12 h), **BBVA**, **Santander** and **Banco do Brasil**.
- **Salesforce, 2026-09-16**: hundreds of instances worldwide, for hours
  (https://www.theregister.com/saas/2026/09/16/salesforce-staggers-back-to-feet-after-global-outage/5296800).
- **Xbox, 2026-07-27**: licence service down for most of a day; mentioned in the Anadolu report cited for 22 December.
- **N-able N-central, 2026-11-09**, one day before the window: hosted service taken offline worldwide, reportedly
  back the next day (https://www.bleepingcomputer.com/news/security/n-able-takes-cloud-platform-offline-after-30-plus-zero-days-published/).

## Doubts

- **Meta, 14 December (3)** is the closest call; 4 is defensible. It was worldwide, over two hours and in all general news.
  I took 3 because Bloomberg, The Straits Times and others describe slow and partial service. The 3.5 hours are
  Meta's times for its business tools; many users were back after about two.
- **Yahoo Mail, 24 December (3) is provisional.** At 14:49 UTC service was "starting to recover". Look for the end time
  before publishing.
- **Ivanti (3)**: my latest information is from 22 December. No date for a return then.
- **Azure Storage (4)**: Microsoft says at most 10% of storage nodes per region failed, which is why it is not a 5.
- **HashiCorp**: 133 hours by its status page; the cyber file says 140. The cause is `cyberattack` because the shutdown
  answered an attack, although HashiCorp later found the platform itself unbreached.
- **Microsoft 365, 17 December** rests on second-tier outlets quoting Microsoft's posts. **X, 22 December** has one source.
- Country lists for the two Microsoft 365 records are partly my reading of "Europe".
- The two **Claude** records were rated by a Claude model. I used the same yardstick as for the earlier Claude and ChatGPT
  records, but they deserve the second reader's eye.

## For the colleagues

- Cyber: `outage_id` candidates after the merge are `2026-12-09-hashicorp-suspends-its-hosted-terraform-service-for`,
  `2026-12-21-ivanti-takes-its-cloud-service-desk-platform` and
  `2026-12-17-freshbooks-accounting-platform-offline-for-days-after`.
- Public: BleepingComputer, 2026-11-17, "Japan takes Fugaku supercomputer offline after cyberattack". Not in any file yet
  when I looked.
