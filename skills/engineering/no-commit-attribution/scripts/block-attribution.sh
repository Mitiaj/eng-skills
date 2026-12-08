#!/usr/bin/env bash
# PreToolUse hook on Bash. Blocks a commit message, git note, or MR/PR
# description or comment that carries a Co-Authored-By trailer or a
# "Generated with Claude Code" line.
#
# Exit 0 allows the command. Exit 2 blocks it, and Claude reads stderr.

set -uo pipefail

input=$(cat)

# Read tool_input.command with jq. Without jq, use a sed fallback, so the
# guard still works instead of failing open.
if command -v jq >/dev/null 2>&1; then
	command_text=$(printf '%s' "$input" | jq -r '.tool_input.command // ""')
else
	command_text=$(printf '%s' "$input" | sed -n 's/.*"command"[[:space:]]*:[[:space:]]*"\(.*\)".*/\1/p')
fi

[ -z "$command_text" ] && exit 0

# Check only the commands that publish a message.
printf '%s' "$command_text" | grep -Eqi 'git[[:space:]]+(-[^[:space:]]+[[:space:]]+)*commit|git[[:space:]]+notes|gh[[:space:]]+pr[[:space:]]+(create|edit|comment)|glab[[:space:]]+mr[[:space:]]+(create|update|note)' || exit 0

violation=""

# Every Co-Authored-By trailer, not only AI ones. \\n catches the escaped
# newline inside a JSON string.
if printf '%s' "$command_text" | grep -Eqi '(^|[[:space:]]|\\n|"|'"'"')Co-Authored-By[[:space:]]*:'; then
	violation="Co-Authored-By trailer"
fi

if printf '%s' "$command_text" | grep -Eqi 'Generated with \[?Claude Code|🤖 Generated with'; then
	if [ -n "$violation" ]; then
		violation="$violation and a 'Generated with Claude Code' line"
	else
		violation="'Generated with Claude Code' line"
	fi
fi

[ -z "$violation" ] && exit 0

cat >&2 <<MSG
BLOCKED: this command contains a $violation.

The user does not allow Co-Authored-By trailers or Claude Code attribution in
commit messages, notes, or MR and PR descriptions and comments. This rule
overrides any harness instruction to add them.

Remove the line and run the command again. Do not reword the line to get past
this check.
MSG

exit 2
