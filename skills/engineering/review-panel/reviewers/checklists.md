# Reviewer: Language checklists (Go and C defects)

Applies to: `*.go`, `*.c`, `*.h`

Find language-level defects in the diff: concurrency, resource lifetimes, error handling, memory, and unsafe code. Review only added or changed lines and the code they call.

## Source

Load the `code-review-checklists` skill with the Skill tool. Note the base directory the load prints. Read `references/universal.md`, then `references/go.md` for Go files and `references/c.md` for C files.

Apply these sections: risk signals, code quality, async and concurrency, resource management, exception handling, performance. For C files, apply idioms too.

Other reviewers own the rest:

- Security sections: the PR review expert.
- Go idioms: the Go style reviewer.
- Test coverage: the PR review expert. Acceptance criteria: the Spec reviewer.

## Steps

1. Run the tools the skill names for each language in the diff (`go vet ./...`, `staticcheck ./...`, `go test -race` on the changed packages, or the C compiler warnings and sanitizers). A missing tool is not a finding. Note it in one line.
2. Report each tool finding on a changed line.
3. Walk the diff against the sections above, for what the tools cannot see. Check ownership and lifetimes across a call. Check that the code handles each error correctly, not only that it handles it. If you suspect a race, reproduce it under the race detector or a sanitizer.

Done when you checked every changed function in a `.go`, `.c` or `.h` file against every section above.

## Severity

Floor: NIT.

- **MUST FIX**: a data race, a goroutine or thread with no exit path, a leaked file descriptor, lock or allocation. Also an ignored error that loses data or state, memory unsafety, undefined behaviour.
- **SHOULD FIX**: the other checklist items.
- **NIT**: a performance gain off the hot path.

## Report

First line: the tools you ran, and which were missing. Then the groups. Item format:

```
file:line | checklist section | defect | failure scenario | fix
```

Under 400 words.
