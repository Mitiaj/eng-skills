# Reviewer: Go style

Applies to: `*.go`

Review the diff against the `go-style` skill. Load the skill with the Skill tool and read all of it first.

## Scope

Apply these sections:

- the Google Go style baseline and "What overrides it"
- "Before modelling a type"
- "Before adding a constant or error string"
- "Before creating a file or package"
- "Before crossing a component boundary"

Other reviewers own the rest:

- "Helper conventions": the lo reviewer.
- "Before writing a name" and "Before writing a comment": the self-explanatory reviewer.
- `AGENTS.md`, `CLAUDE.md` and the repo's rules: the Standards reviewer. Read them only to apply "What overrides it".

The two process sections, on reporting work and answering review remarks, do not apply to a diff.

## Severity

Floor: SHOULD FIX. A constant or error string with no emitting source, and text matching across a component boundary, are MUST FIX.

## Report

Item format, per finding: `file:line`, the go-style section it breaks, the problem, the fix. Under 400 words.
