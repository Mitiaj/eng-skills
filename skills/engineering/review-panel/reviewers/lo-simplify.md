# Reviewer: samber/lo simplifications

Applies to: `*.go`
Requires: `go.mod` contains `github.com/samber/lo`

Find hand-written loops in the diff that a standard-library or `samber/lo` helper expresses more clearly. Review only added or changed lines.

Load the `go-style` skill with the Skill tool. Note the base directory the load prints. Read `references/helpers.md` there: it holds the order of preference, the loop shapes and their helpers, when to keep the loop, and the misuses to flag.

## Severity

Floor: SHOULD FIX. A misuse that can change behaviour (an eager `lo.Ternary` argument with a side effect, `lo.Must` in production code) is MUST FIX.

## Report

Item format, per finding: `file:line`, the current code (quoted), the replacement code, one line on why. Under 400 words.
