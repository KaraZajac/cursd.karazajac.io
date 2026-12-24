#!/usr/bin/env bash
# Collect everything that updates by itself, commit what changed and push it to main. The
# server sees the push within ten minutes and publishes the site.
#
# Runs every six hours from a systemd user timer (deploy/cursd-collect.timer) in a clone of its
# own, or by hand on GitHub (.github/workflows/collect.yml). Every attempt starts from
# origin/main and throws away whatever else is in the folder, so it refuses to run in a
# checkout that somebody works in: the timer's clone is marked with
#   git config cursd.collector true
# The two catalogs are not collected: they are reviewed (research/UPDATE.md).
set -uo pipefail

FAILED=()

give_up() {
  echo "CURSD update failed: $1" >&2
  # Without this the site would just go on showing old figures. At most one a run, so four a day.
  [[ -n "${GITHUB_ACTIONS:-}" ]] || notify-send --app-name=CURSD "CURSD could not update" \
    "$1. Details: journalctl --user -u cursd-collect" 2>/dev/null
  exit 1
}

collect() {
  FAILED=()
  local -A job=()
  local pid
  # The feeds take a second. Like the status pages they write data/collected.json: not at the same time.
  node scripts/collect-feeds.mjs || FAILED+=("feeds")
  node scripts/collect-statuspage.mjs & job[$!]="status pages"
  node scripts/collect-series.mjs kev nvd hn-outage hn-cyber & job[$!]="monthly series"
  node scripts/collect-series.mjs ransomware & job[$!]="ransomware posts" # its API allows one request a minute
  node scripts/collect-weekly.mjs & job[$!]="weekly outage counts"
  for pid in "${!job[@]}"; do wait "$pid" || FAILED+=("${job[$pid]}"); done
  # One company's page being down is no reason to hold back the rest.
  (( ${#FAILED[@]} == 0 )) || echo "With errors: $(printf '%s; ' "${FAILED[@]}")" >&2
  (( ${#FAILED[@]} < 5 ))
}

main() {
  cd "$(dirname "${BASH_SOURCE[0]}")/.." || exit 1
  if [[ "$(git config cursd.collector)" != true && -z "${GITHUB_ACTIONS:-}" ]]; then
    echo "This is not the collector's own clone, and a run would discard uncommitted work. See README.md." >&2
    exit 2
  fi
  export GIT_TERMINAL_PROMPT=0 GIT_ASKPASS=true # fail instead of asking for a password
  export GIT_AUTHOR_NAME="${GIT_AUTHOR_NAME:-cursd-collect}" GIT_AUTHOR_EMAIL="${GIT_AUTHOR_EMAIL:-actions@users.noreply.github.com}"
  export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"

  local try wait
  for try in 1 2 3; do
    # Right after the laptop wakes there may be no network yet: allow five minutes.
    wait=0
    until git fetch --quiet origin main; do
      (( ++wait <= 10 )) || give_up "GitHub cannot be reached"
      sleep 30
    done
    git reset --quiet --hard origin/main || give_up "the clone is broken"
    collect || give_up "every collector failed"
    git add data
    if git diff --cached --quiet; then echo "Nothing changed."; return; fi
    git diff --cached --name-only --diff-filter=d | while read -r f; do
      node -e 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"))' "$f" || exit 1
    done || give_up "a data file is not valid JSON"
    git commit --quiet -m "data: status pages and feeds, $(date -u +%Y-%m-%dT%H:%MZ)" || give_up "git commit failed"
    if git push --quiet origin HEAD:main; then git log -1 --stat --format='Pushed %h: %s'; return; fi
    echo "Push refused, probably because main has moved on. Starting again from there." >&2
  done
  give_up "the push was refused three times"
}

main "$@"; exit
