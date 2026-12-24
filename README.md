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
| `deploy/` | The timer that runs the collectors |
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
npm run collect                 # everything that updates by itself, a few minutes (the timer does this)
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
outage counts. `scripts/update.sh` collects them, commits what changed and pushes it. It is started
by a systemd user timer on Kara's laptop, in a clone of its own (`~/.local/share/cursd-collect`), and
says so on the desktop when it cannot publish. A run that was missed while the laptop was asleep or
off happens as soon as it is back.

```sh
systemctl --user list-timers cursd-collect.timer      # when it ran, when it runs next
journalctl --user -u cursd-collect -n 50              # what the last runs did
systemctl --user start cursd-collect                  # run it now
```

To install it:

```sh
git clone https://github.com/KaraZajac/cursd.karazajac.io ~/.local/share/cursd-collect
git -C ~/.local/share/cursd-collect config cursd.collector true
cp deploy/cursd-collect.{service,timer} ~/.config/systemd/user/
systemctl --user daemon-reload && systemctl --user enable --now cursd-collect.timer
```

It used to run in GitHub Actions. GitHub refuses the runs of a private repository when the account's
free minutes are used up or a payment fails, and did so from 21 December 2026, so the workflow
is now started by hand only (it runs the same script).

**Not by itself: the two catalogs**, and with them the levels on the front page, which are computed
as of the day the catalogs were last reviewed. `research/UPDATE.md` says how a review is done.

## Deploy

The server checks `main` every 10 minutes (`cursd-sync`) and runs
`site-deploy cursd.karazajac.io`, which builds and publishes `dist/`; `onion-sync` then
refreshes the onion copy. A push to `main` is a deploy.
