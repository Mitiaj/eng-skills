# Go test defaults

Use these only when the repo has no test conventions rule. A repo rule always wins.

- **One table test per function or stage.** A new behaviour is a new entry in the existing table. It is not a new test function or file.
- **Red with one entry.** Run one entry with `go test -run 'TestName/entry_name' ./path/to/pkg`. Go writes spaces in subtest names as underscores.
- **Entry names say the outcome**: `"returns error when config is missing"`, not `"test case 3"`.
- **Scenario completeness.** Each seam has an entry for the success path and for each error path the code returns. It also has an entry for each edge case the spec names (empty input, zero values, limits).
- **Assertions compare whole values** where they can, so a new field cannot slip through unchecked.
