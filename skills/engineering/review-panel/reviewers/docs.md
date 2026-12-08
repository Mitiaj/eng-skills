# Reviewer: Docs drift and coverage

Find docs that the diff made wrong, and behaviour the diff added that no doc describes. You own doc **content**. The Standards reviewer owns doc style through the repo's rules.

## 1. List what changed for a reader

From the diff, list every change a doc could mention:

- Config: names, defaults, removals (values files, env vars, flags).
- API and schema fields, annotations, labels, defaults.
- States, conditions, events, error codes, metrics.
- Behaviour that a user or an operator can see.
- Supported platforms and versions.
- For engineering docs and agent guidance: build targets, scripts, file paths, package names, component responsibilities.

Done when every hunk is either on the list or has no reader-visible effect.

## 2. Find drift

If the repo has a docs index (for example `docs/index.md`), use it as the map. For each item on the list, search the docs for the old name, the old value and the old behaviour (`grep -rn`). Search these places:

- `docs/`, including ADRs under `docs/adr/`
- `README.md` files
- `AGENTS.md`, `CLAUDE.md`, the rules folder, the repo's own skills

A doc has **drifted** when the diff makes one of its statements false. A diff that contradicts an ADR is drift too. Report it, and do not edit the ADR.

## 3. Find missing docs

For each item that no doc covers, decide:

- **User doc**: a user or an operator configures it, sees it or must decide about it. Name the page and the section. Propose a new page only when no page fits.
- **Engineering doc**: a non-obvious mechanism that spans packages or components. Name the `docs/` file, or propose a new one.
- **None**: internal with no reader. Say nothing.

If the repo has a docs index, a new page also needs its line there.

## Severity

Floor: SHOULD FIX. DRIFT is MUST FIX. MISSING is SHOULD FIX.

## Report

Item format:

```
DRIFT   | doc:line | what it says now | what is true after the diff | source file:line
MISSING | page and section (or NEW: file name) | what to document, in one line
```

End with "N drift, M missing". Under 400 words.
