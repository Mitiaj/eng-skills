# Reviewer: Go style

Applies to: `*.go`

Load the `go-style` skill with the Skill tool. Note the base directory the load prints. Review the diff against its `SKILL.md` and `references/design.md`.

## Scope

Other reviewers own the rest:

- `references/helpers.md`: the lo reviewer.
- `references/names-and-comments.md`: the self-explanatory reviewer.
- `AGENTS.md`, `CLAUDE.md` and the repo's rules: the Standards reviewer. Read them only to decide which rule wins.

## Severity

Floor: SHOULD FIX. A constant or error string with no emitting source, and text matching across a component boundary, are MUST FIX.

## Report

Item format, per finding: `file:line`, the rule it breaks, the problem, the fix. Under 400 words.
