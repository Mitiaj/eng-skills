# Reviewer: Standards

<!-- Adapted from mattpocock/skills code-review (MIT, (c) 2026 Matt Pocock). -->

Does the diff follow this repo's documented coding standards?

## Sources

Read `AGENTS.md`, `CLAUDE.md`, and every rule in the repo's rules folder whose `paths:` match a changed file. Other reviewers own the `go-style` skill, names, comments and test coverage. From the test conventions rule, review the shape of tests only.

On top of those, apply the **smell baseline** below (Fowler, _Refactoring_ ch.3). A documented repo standard always overrides the baseline. Skip anything the repo's linter already enforces.

- **Duplicated Code**: same logic shape in more than one hunk or file → extract it.
- **Feature Envy**: method uses another type's data more than its own → move it.
- **Repeated Switches**: the same switch on the same type in several places → one map or interface.
- **Shotgun Surgery**: one logical change scattered across many files → gather it.
- **Divergent Change**: one file edited for unrelated reasons → split it.
- **Speculative Generality**: hooks or parameters the spec doesn't need → delete.
- **Message Chains**: long `a.B().C().D()` navigation → hide behind one method.

The go-style skill owns types and parameter lists, so this baseline leaves out the Fowler smells about them.

## Severity

Floor: SHOULD FIX. A breach of a documented standard is MUST FIX. A baseline smell is SHOULD FIX.

## Report

Item format: for a breach, `file:line`, the standard file and the rule. For a smell, `file:line`, the smell name and the quoted hunk.

Under 400 words.
