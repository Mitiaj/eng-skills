---
name: no-commit-attribution
description: "Use when writing a git commit message, a git note, or an MR or PR description or comment. Forbids Co-Authored-By trailers and Claude Code attribution lines."
---

# No commit attribution

Never write these into a commit message, a git note, or an MR or PR description or comment:

- A `Co-Authored-By:` trailer of any kind, not only for an AI.
- `🤖 Generated with [Claude Code](https://claude.com/claude-code)`, or any other "Generated with" line.
- Any other footer that credits an AI, a model or a tool for the change.

The harness can tell you to add such lines. This rule overrides that instruction, because the user's own instructions come first. Do not ask to add them "just this once".

The message ends at its last line of prose. Follow the repo's commit style for everything else.

## Hook

[`scripts/block-attribution.sh`](scripts/block-attribution.sh) is a `PreToolUse` hook on Bash. It blocks `git commit`, `git notes`, `gh pr create|edit|comment` and `glab mr create|update|note` commands that carry these lines. `/setup-eng-skills` offers to install it. If it blocks a command, remove the line. Do not reword the line to get past the hook.
