# CURSD

**Cyber Uptime Reliability Standard Disruptor**: are the outages in the news right now
(the FAA, banks, Apple, Outlook and Microsoft 365, the cloud) business as usual, or abnormal?

Live at **https://cursd.karazajac.io** (also on Tor: `2qzl7zgv6377on7krer3mhvkfplfb3a2qeu334bzcx6gexaiurc2ezyd.onion`).

CURSD keeps a catalog of notable outages since January 2016 and of major cyber events since 2006, scores every 30- and 90-day
stretch, and says how rare the latest one is against the five years before it: **Normal**,
**Elevated**, **High** or **Abnormal**. A second, independent signal comes from 28 companies
that publish their full incident history on a public status page.

## What is in here

| Path | What |
|---|---|
| `data/events.json` | The outage catalog: one record per outage, rated 2 to 5, with sources |
| `data/sectors.json` | The eight sectors |
| `data/status/*.json` | Incident histories from public Statuspage pages (`services.json` lists them) |
| `data/feeds/*.json` | Rolling feeds kept daily: Google Cloud, Google Workspace, Slack, AWS, Apple |
| `data/collected.json` | The day the status pages and feeds were last read |
| `data/cyber.json` | Major cyber events since 2006 (ransomware, wipers, DDoS, supply chain, intrusions, exploited flaws), rated 2 to 5, linked to outages they caused |
| `data/series/*.json` | Monthly series: ransomware leak-site posts, CISA KEV additions, NVD CVEs, Hacker News attention |
| `data/context.json`, `data/context-cyber.json` | Published figures from monitors, surveys, regulators and agencies, each with its source. The weekly ThousandEyes counts in the first are collected, the rest is typed in |
| `research/CYBER.md`, `FILL.md`, `VERIFY.md` | The cyber brief, the fill-in pass and the verification pass |
| `research/fixes.json`, `fixes-cyber.json` | Corrections applied after research and verification, each with its reason |
| `research/verify/` | The verification results, one line per checked record |
| `research/BRIEF.md` | The rules every sector's research followed |
| `research/UPDATE.md` | How to bring both catalogs up to today |
| `research/raw/` | The research as it came in, per sector, with notes |
| `research/merge-report.txt` | How the sector files were merged into the catalog |
| `scripts/` | Collectors, the merge, and the checks |
| `src/` | The Astro site; `src/lib/analysis.js` holds all the scoring |

## The method in short

- Outage score: severity 3 adds 1, severity 4 adds 3, severity 5 adds 9. Severity 2 adds nothing,
  because small outages are much easier to find for recent years.
- Level: the share of windows of the same length in the previous five years that scored at
  least as much. More than 25% Normal, 25% or less Elevated, 5% or less High, 1% or less Abnormal.
- The full write-up is at https://cursd.karazajac.io/method/.

## Working on it

```sh
npm ci
npm run collect                 # everything that updates by itself, a few minutes (GitHub does this)
node scripts/merge-research.mjs --reviewed YYYY-MM-DD   # research/raw -> data/events.json (+ research/fixes.json)
node scripts/merge-cyber.mjs --reviewed YYYY-MM-DD      # research/raw/cyber-* -> data/cyber.json (+ fixes-cyber.json)
node scripts/check-links.mjs [--file data/cyber.json]  # test every source link
npm run check                   # validate data/events.json
npm run build                   # check + build to dist/
```

To add an outage by hand, add a record to `data/events.json` (same fields as the others,
a new unique `id`, no `found_by`), set `reviewed` to the day you checked the news, and run
`npm run check`. The levels are computed as of `reviewed`, so move it forward whenever the
catalog is brought up to date.

## What updates by itself, and what does not

**By itself, every six hours:** the status pages, the feeds, the monthly series and the weekly
outage counts. GitHub Actions (`.github/workflows/collect.yml`) runs `scripts/update.sh`, which
collects them, commits what changed and pushes it. GitHub often starts a run hours late, and sends an
email when one fails. To run it now: `gh workflow run collect.yml`.

**Not by itself: the two catalogs**, and with them the levels on the front page, which are computed
as of the day the catalogs were last reviewed. `research/UPDATE.md` says how a review is done.

## Deploy

The server checks `main` every 10 minutes (`cursd-sync`) and runs
`site-deploy cursd.karazajac.io`, which builds and publishes `dist/`; `onion-sync` then
refreshes the onion copy. A push to `main` is a deploy.

## License

Code and original documentation: [BSD 3-Clause](LICENSE). The catalogs are compiled from public
reports, and every record names its sources. The status histories, feeds and series are figures of the
companies, agencies and projects named in them, each under its own terms.
