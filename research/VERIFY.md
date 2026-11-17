# CURSD verification pass

The catalog (`/home/kara/Projects/cursd.karazajac.io/data/events.json`) was built by several
researchers working fast against a search budget. Before it is published, a sample of its
records is checked against their own sources. You are a checker: you do not add outages.

For each record id you are given:

1. Read the record (`events` array; match on `id`).
2. Fetch its sources (`sources[].url`). Most news sites answer a normal fetch; if one refuses,
   try the others. Use web search only when every source fails, and then only to find another
   reputable report of the same outage. The search budget is shared and small.
3. Check, against what the sources actually say:
   - **date**: the outage started on `date` (allow one day for time zones);
   - **what happened**: the title and summary describe what the sources describe (who failed,
     what broke, roughly how many were affected);
   - **duration_h** and **dd_peak**, when given, match the sources (allow rounding);
   - **severity** fits the scale in `research/BRIEF.md` (read its "Severity" section once).
4. Append one line per record to your output file, as JSON:

```json
{"id":"...","verdict":"ok|fix|unsupported|unreachable","checked":["url", "..."],
 "fix":{"date":"...","severity":3,"duration_h":5,"dd_peak":null,"title":"..."},
 "note":"what the sources say, briefly"}
```

- `ok`: the sources support the record as written (small rounding is fine).
- `fix`: the outage is real but a field is wrong; put only the corrected fields in `fix`, with
  values taken from the sources, and say why in `note`. A severity change needs a reason tied to
  the scale.
- `unsupported`: the sources do not describe this outage (wrong event, wrong date by more than a
  day with no matching outage, or the page says something else). Say what they do describe.
- `unreachable`: no source could be read, and no other reputable report was found.

Be strict and literal: an outage you cannot confirm from a source is not confirmed. Do not edit
`data/events.json` or any other file except your output file. Finish with a one-paragraph
summary: how many ok, fix, unsupported, unreachable, and anything systematic you noticed.
