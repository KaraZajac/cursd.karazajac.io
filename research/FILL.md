# CURSD fill-in pass

The first research pass (see `BRIEF.md`) ran out of shared web-search budget, so some
years and some well-known outages are missing. This pass fills those gaps. **Every rule in
`BRIEF.md` still applies**: inclusion rules, severity scale, record format, sourcing rules
(only URLs you actually saw or fetched in this session; never construct or recall a URL).

## What is different this time

1. **Check the catalog before adding anything.** The merged catalog is
   `/home/kara/Projects/cursd.karazajac.io/data/events.json` (`events` array, each with `date`,
   `title`, `orgs`, `sector`). An outage already there (same organisation within about three
   days) must not be added again. Use a quick `python3 -c` or `grep -i` on that file.
2. **Search is rationed.** All agents share a web-search budget of about 100 searches an hour.
   Use search only to find a source for a specific known outage. Prefer fetching pages directly:
   - Wikipedia articles and their reference lists (e.g. `https://en.wikipedia.org/wiki/2021_Facebook_outage`),
     Wikipedia list and category pages, and "YYYY in aviation"-style year pages;
   - publishers' own archives and tag pages: The Register (`theregister.com/Tag/outage/`),
     BleepingComputer, MacRumors, Computerworld, Data Center Dynamics, Light Reading, Aviation
     Week, Simple Flying, Finextra, American Banker;
   - official post-incident pages: AWS Post-Event Summaries, Azure status history, Google Cloud
     incident reports, Cloudflare and GitHub blogs, FCC and DOT/OIG reports.
3. **Targets first, then the thin years.** Work through your target list, then sweep the thin
   years named in your task for further severity 3 to 5 outages.
4. **Write to your own file**: `research/raw/<sector>-fill.jsonl` (one JSON record per line,
   append as you go), and a short `research/raw/<sector>-fill.notes.md` at the end listing
   what you added, what you could not source, and any record in the catalog you believe is wrong
   (wrong date, wrong severity, a URL that does not support it).

Finish with a brief summary: records added per year and severity, targets not found.
