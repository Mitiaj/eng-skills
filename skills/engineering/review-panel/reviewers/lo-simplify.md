# Reviewer: samber/lo simplifications

Applies to: `*.go`
Requires: `go.mod` contains `github.com/samber/lo`

Find hand-written loops in the diff that a standard-library or `samber/lo` helper expresses more clearly. Review only added or changed lines.

The rule is the "Helper conventions" section of the `go-style` skill. Load the skill with the Skill tool first.

## Order of preference

1. **The standard library**, when it fits: `slices.Index`, `slices.IndexFunc`, `slices.ContainsFunc`, `slices.SortFunc`, `slices.Collect(maps.Keys(m))`, builtin `min` and `max`.
2. **`samber/lo`**, at the version in `go.mod`. Before you suggest a helper, run `go doc github.com/samber/lo <Name>` and make sure it exists with that signature.
3. **The loop**, when a helper hides real work.

## Loop shapes and their helpers

| Loop shape | Helper |
|---|---|
| append a transformed item per element | `lo.Map` |
| `if` + append | `lo.Filter` (`lo.Reject` for the inverse) |
| `if` + append a transformed item | `lo.FilterMap` |
| append a nested slice per element | `lo.FlatMap` |
| return the first match | `lo.Find`, `lo.FindIndexOf` |
| set `found = true` and `break` | `lo.SomeBy`, `lo.ContainsBy` |
| every element must match | `lo.EveryBy` |
| count matches | `lo.CountBy` |
| sum a field | `lo.SumBy` |
| build `map[key]item` | `lo.KeyBy` |
| build `map[key]value` | `lo.SliceToMap` |
| build `map[key][]item` | `lo.GroupBy` |
| a `seen` map to drop duplicates | `lo.Uniq`, `lo.UniqBy` |
| drop zero values | `lo.Compact` |
| collect map keys or values | `lo.Keys`, `lo.Values` |
| transform a map | `lo.MapValues`, `lo.MapEntries`, `lo.MapToSlice` |
| `v := x; &v` | `lo.ToPtr` |
| nil check, then dereference | `lo.FromPtr`, `lo.FromPtrOr` |
| first non-zero value | `lo.CoalesceOrEmpty` |

## Keep the loop when

The go-style skill keeps a loop that does real work per element. In practice, that means:

- the body returns an error, or must stop on context cancellation. `lo` callbacks cannot return an error.
- the body exits early with a side effect, or writes more than one output.
- three or more chained helpers read worse than one loop.

## Misuse to flag in the diff

- `lo.Ternary` or `lo.If` with an argument that calls a function, allocates or can panic. Go evaluates both branches.
- `lo.Must` outside tests and package init.
- A helper wrapped around a single element, or a `lo` call where a plain expression is shorter.

## Severity

Floor: SHOULD FIX. A misuse that can change behaviour (an eager `lo.Ternary` argument with a side effect, `lo.Must` in production code) is MUST FIX.

## Report

Item format, per finding: `file:line`, the current code (quoted), the replacement code, one line on why. Under 400 words.
