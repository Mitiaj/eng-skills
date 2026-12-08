---
name: code-review-checklists
description: Language-specific review checklists for C and Go - memory safety, fd and resource lifetimes, signal-handler safety, goroutine lifetimes, context propagation, error wrapping. Use when reviewing or writing C or Go, before committing systems code, or when asked what to check in a diff. Also names the sanitizer and vet tooling that catches each class mechanically.
metadata:
  origin: own
  source: "references/ from alirezarezvani/claude-skills (license in references/LICENSE)"
  source-url: "https://github.com/alirezarezvani/claude-skills"
  license: "MIT, Copyright (c) 2025 Alireza Rezvani"
  changes: "One path fix in references/go.md and references/c.md."
---

# Code review checklists — C and Go

Concrete things to flag in a diff, per language. These are review *checklists*, not
style guides: every line names a specific defect with a reason.

## How to use

1. Read `references/universal.md` — applies to every review.
2. Read the file for the language in the diff:
   - C / headers (`.c`, `.h`) → `references/c.md`
   - Go (`.go`) → `references/go.md`
3. Walk the diff against those lists. Report what you find with file:line.

Do not paste a checklist back at the user. Apply it and report the findings.

## Run the tools first

Most of these classes are caught mechanically, and a tool that reads the whole
program beats a human reading a diff. Run these before reviewing by eye, and
review for what they cannot see — ownership, lifetimes across a call boundary,
whether an error is *correctly* handled rather than merely handled.

**C**

```sh
gcc -Wall -Wextra -Werror              # or clang; the baseline
clang-tidy <file>                      # static, catches many of the c.md items
valgrind --leak-check=full --track-fds=yes ./prog   # fd leaks matter in C/R work
gcc -fsanitize=address,undefined       # ASan+UBSan; run the test suite under it
gcc -fsanitize=thread                  # data races; separate build from ASan
```

**Go**

```sh
go vet ./...
staticcheck ./...
go test -race ./...                    # catches the WaitGroup/mutex-copy class
go test -run xxx -bench . -benchmem    # allocation regressions
```

`go test -race` and ASan/TSan find the concurrency defects listed in these files
far more reliably than reading. If a review turns up a suspected race, reproduce
it under the detector rather than arguing from the diff.

## Scope note

These cover C and Go only. For another language, fall back to
`references/universal.md` plus normal review — do not stretch a C rule onto a
language whose memory model differs.

## Attribution

`references/c.md`, `references/go.md` and `references/universal.md` are taken
from the `code-reviewer` skill in
[alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)
(MIT, Copyright (c) 2025 Alireza Rezvani), upstream commit `19392f7`, retrieved
2026-09-04. Unmodified except for this packaging. The MIT license text is in
`references/LICENSE`.
