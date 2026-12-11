#!/bin/sh
# Checks the first line of commit messages against the project's format.
#   check-commit-msg.sh <message-file>     one message; the commit-msg hook calls it this way
#   check-commit-msg.sh --range <a>..<b>   every commit in the range, for CI and review
# TYPES and PATTERN are the only place the format is defined: change it here.

TYPES='feat|fix|refactor|test|docs|chore'
PATTERN="^($TYPES)(\([^()]+\))?!?: [^ ]"
# First lines git writes itself.
EXEMPT='^(Merge |Revert "|fixup! |squash! |amend! )'

# Match bytes, so non-ASCII descriptions behave the same under every locale.
LC_ALL=C
export LC_ALL

valid() {
  printf '%s\n' "$1" | grep -Eq -e "$EXEMPT" -e "$PATTERN"
}

explain() {
  echo "Expected: <type>[(scope)][!]: <description>" >&2
  echo "Types:    $(printf '%s' "$TYPES" | sed 's/|/, /g')" >&2
}

if [ "$1" = "--range" ]; then
  [ -n "$2" ] || { echo "usage: $0 --range <a>..<b>" >&2; exit 2; }
  commits=$(git log --format='%h %s' "$2") || exit 2
  bad=$(printf '%s\n' "$commits" | while read -r hash subject; do
    [ -z "$hash" ] || valid "$subject" || echo "  $hash $subject"
  done)
  [ -z "$bad" ] && exit 0
  echo "Commit messages that do not follow the format:" >&2
  echo "$bad" >&2
  explain
  exit 1
fi

[ -f "$1" ] || { echo "usage: $0 <message-file> | --range <a>..<b>" >&2; exit 2; }
# The first line that is neither blank nor a comment. Git rejects an empty message itself.
subject=$(sed -e '/^#/d' -e '/^[[:space:]]*$/d' "$1" | sed -n '1p')
if [ -z "$subject" ] || valid "$subject"; then exit 0; fi
echo "Commit message does not follow the format: $subject" >&2
explain
exit 1
