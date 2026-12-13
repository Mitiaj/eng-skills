---
name: tdd
description: "Test-driven development: the red → green loop, one vertical slice per cycle. Use when building a feature or fixing a bug test-first, or when the implement skill reaches its test step."
---

TDD here is the red → green loop, one **vertical slice** per cycle: one failing test, then just enough code to make it pass. Each test is a **tracer bullet**: write the next one from what the last cycle taught you.

The repo's test conventions rule defines the shape of a test: the rule that covers test files, named in `eng-skills.md` or found in the rules folder. Read it before the first cycle. With no rule in a Go repo, read [`references/go.md`](references/go.md).

Only if a `go.mod` covers the files you will change: load the `go-style` skill with the Skill tool and read its three references before the first cycle. Green code follows them, so review does not have to send it back.

## 1. Agree the seams

A **seam** is the public boundary where you observe behaviour: an exported function, a gRPC or HTTP handler, a reconcile stage. Tests live at seams. The test conventions rule and `AGENTS.md` say which test file each seam's tests go in.

Before any test, list the seams you plan to test. Give each one line on what it catches and what it misses. Map every acceptance criterion and user story in the spec to the seam and the test that will prove it. Confirm the list with the user. Done when the user approved the seams and every criterion has a test.

## 2. Loop

Per behaviour:

1. **Red.** Add one test. Run it with the repo's run-one-test command and watch it fail for the reason you expect. A compile error or the wrong failure is not red yet. If the test passes at once, invert the logic it covers, check that it fails, then restore the logic.
2. **Green.** Write the minimum code that passes it. Run the same command.
3. Pick the next behaviour.

Done when every agreed seam meets the scenario-completeness bar of the test conventions rule.

Refactoring is not part of the loop. It belongs to review (`review-panel`).

## Good and bad tests

A good test exercises behaviour through the public interface and survives an internal refactor. Its name says **what** the caller gets, not **how** the code does it.

Bad tests, to rewrite on sight:

- **Implementation-coupled**: asserts on calls to internal collaborators, call counts or call order, or reads state through a side channel instead of the interface. The tell: it breaks on a refactor that keeps behaviour.
- **Tautological**: the expected value recomputes what the code computes, so it passes by construction. Expected values come from an independent source: a known literal, a worked example, the spec.
- **Horizontal**: all tests first, then all code. These tests describe imagined behaviour. Work in vertical slices.

## Mocks

Mock at **system boundaries** only: the external systems the repo's rules name as mock boundaries, and the clock. Use the real code for your own packages.

If a boundary is hard to mock, inject it as a narrow interface, one method per operation. Generate its mock the way the repo's rules say.
