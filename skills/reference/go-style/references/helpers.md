# Loop helpers

Replace a hand-written search, filter or transform with a helper that says it
more clearly. If the codebase already uses another helper set, use that one.

## Order of preference

1. **The standard library**, when it fits: `slices.Contains`, `slices.Index`, `slices.IndexFunc`, `slices.ContainsFunc`, `slices.SortFunc`, `slices.Collect(maps.Keys(m))`, builtin `min` and `max`.
2. **`samber/lo`**, only if `go.mod` already has it, at that version. Run `go doc github.com/samber/lo <Name>` first to make sure the helper exists with that signature.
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

- the body returns an error, or must stop on context cancellation.
- the body does real work per element, exits early with a side effect, or writes more than one output.
- three or more chained helpers read worse than one loop.

## Misuse

- `lo.Ternary` or `lo.If` with an argument that calls a function, allocates or can panic. Go evaluates both branches.
- `lo.Must` outside tests and package init.
- A helper wrapped around a single element, or a `lo` call where a plain expression is shorter.
