# CURSD update pass

Brings both catalogs from their last review up to today. The headline levels on the site are
computed as of `reviewed`, so until this pass is run the front page stands still, however
fresh the status pages are.

**Every rule in `BRIEF.md` (outages) and `CYBER.md` (cyber events) still applies**: what
counts, the severity scale, the record format, the sourcing rules. This file only says what is
different in an update. Consistency matters more than volume: an outage gets in this month only
if the same outage would have got in in 2019.

## 1. The window

From **7 days before `reviewed`** (in `data/events.json`, `data/cyber.json`) to **today**. The
overlap catches what was reported late. An event already in the catalog (same organisation
within about three days) is not added again; check with `python3` or `grep -i` first.

## 2. Where to look

Fetch these directly, then search for the rest, sector by sector:

- the collectors' own files, which are fresh: `data/status/*.json` (major and critical incidents
  in the window) and `data/feeds/*.json`. They show *that* something happened; it still needs a
  news report or an official post-incident report to get in;
- Network World's yearly "network outage report and internet health check" and the outages it links;
- post-incident pages: Azure status history, AWS post-event summaries, Google Cloud incidents,
  the Cloudflare and GitHub blogs;
- archives and tag pages: The Register, BleepingComputer, The Record, SecurityWeek, Data Center
  Dynamics, MacRumors, Finextra, American Banker, Light Reading, Simple Flying;
- for cyber events also CSIS, "Significant Cyber Incidents", and CISA's directives and advisories.

Then ask of every sector: which of its main services had an outage in the window? Search each by
name. A sector with nothing to report is a result; say so in the notes.

## 3. Follow-ups

Outages keep being explained after they end. For records of the last 60 days whose `cause` is
`unknown` or whose `duration_h` is empty, and for every one rated 4 or 5, look for what has been
published since: the cause, the end, the number of people hit. A correction goes into the notes
as `{"<id>": {"cause": "...", "why": "what the source says, with its URL"}}`, never into the
catalog directly.

## 4. Output

One JSON record per line, appended as soon as you have it:

- outages: `research/raw/update-YYYY-MM-DD-<part>.jsonl`
- cyber events: `research/raw/cyber-YYYY-MM-DD.jsonl` (the name has to start with `cyber-`)

with a short `<same name>.notes.md` beside it: what was searched, corrections to older records,
events left out and why, doubts.

Set `outage_id` in the cyber file at the end, when the outage records are final: an id comes from the
date and the first seven words of the title, so a new title is a new id.

## 5. A separate reader checks every new record

The method page says that everything from the last 90 days was checked by somebody other than
its researcher. Keep that true: check **every** new record as `VERIFY.md` says and write the results
to the next free `research/verify/outages-N.jsonl` and `cyber-N.jsonl`. Corrections, with their
reason, go into `research/fixes.json` and `fixes-cyber.json`.

Start the check when the research files are closed; a record rewritten afterwards has to be checked again.
What the first round of December 2026 found in 6 of 10 records, and nearly always in the details:

- one place's facts stretched to all (one hospital on paper became "hospitals in two states"; one region's servers became all servers);
- plans and forecasts told as facts, and first reports that the victim has since corrected. Read the victim's own latest notice;
- a figure or a reason that is true but in none of the cited pages, often in the "Rated 3 because" sentence;
- the two records of one incident disagreeing on a date, a count or a duration.

## 6. Is a jump in the level real?

A review looks harder at five weeks than the first research pass did at ten years, so it finds more. Before
publishing a level that jumps, test it:

- count severity 4 and 5 only, which were hard to miss in any year (`assessEvents` over the filtered list);
- look at the measures nobody searches for: `data/series/*.json`, the status pages, the weekly outage counts, and the number of
  incidents per month in an index that counts the same way every month (KonBriefing);
- compare the ratings with how the same kind of event was rated before.

In December 2026 all three agreed that the wave of attacks was real: ransomware posts at a record, KonBriefing at some
780 incidents in the month against 26 to 44 a month in the first half of the year.

## 7. Publish

```sh
node scripts/merge-research.mjs --reviewed YYYY-MM-DD   # the day the news was checked
node scripts/merge-cyber.mjs --reviewed YYYY-MM-DD
git diff --stat data/                                    # only additions and the corrections above
npm run build                                            # checks both catalogs, then builds
```

Outages first: `merge-cyber.mjs` checks each `outage_id` against `data/events.json`. Ids that are
published never change. Read the front page of the build before pushing; a push to `main` is a
deploy. Do not move `reviewed` forward if a part of the sweep was not done.
