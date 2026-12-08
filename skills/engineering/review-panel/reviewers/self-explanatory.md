# Reviewer: Self-explanatory code

The code must explain itself through names and structure. A comment that explains **what** code does is a function waiting for a name. AI-written code tends to carry vague names and narration comments: expect most new comments to go.

## Source

For Go files: the sections "Before writing a name" and "Before writing a comment" in the `go-style` skill. Load the skill with the Skill tool and read both first. For other languages: the rules in this file and the repo's own rules. This file maps them to verdicts.

## Comments

Give **every** comment the diff adds or changes exactly one verdict:

- **KEEP**: it holds one of the things the go-style skill keeps, or a proto field's contract.
- **DELETE**: it is a kind of comment the go-style skill rejects, or a section divider.
- **EXTRACT**: it explains what a block does. Propose a function name built from the comment. Keep a one-line comment only if a **why** remains.
- **SHORTEN**: a doc comment a linter requires, such as Go's `revive` `exported` rule. It stays. Cut it to one sentence on what the caller gets, plus any why.
- **MOVE**: the long cross-package comment the go-style skill sends to `docs/`. Name the engineering doc under `docs/`, never a user-facing page.
- **LINK**: the code follows another project but lacks the upstream link the go-style skill requires. Write the link.

Also give **LINK** to new code with no comment that copies or mirrors upstream logic. Hints: the same names as upstream, a constant or error string from upstream, a ported algorithm.

## Names

Review every identifier the diff introduces: functions, methods, types, fields, variables, constants, parameters. Run `grep -rn` on each one you flag and read every call site.

Flag a name that:

- is vague: `data`, `info`, `result`, `res`, `tmp`, `val`, `obj`, `item`, `handle`, `process`, `manager`, `helper`, `util`, `do`, unless the scope is a few lines.
- lies, in one of the three ways the go-style skill lists.
- is a bool or a predicate func that does not read as a yes/no question (`ready`, `isReady`, `hasOwner`).
- names one concept differently from the rest of the diff or package.

Propose a replacement for each flagged name.

## Severity

Floor: SHOULD FIX. A name or comment that states something false is MUST FIX.

## Report

First line: "N comments: K keep, D delete, E extract, S shorten, M move, L link. P names flagged." Then the groups. Item format, one row per comment that is not KEEP and one row per flagged name:

```
file:line | verdict | the comment or name | proposed change
```

Under 500 words.
