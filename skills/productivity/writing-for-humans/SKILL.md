---
name: writing-for-humans
description: How to write text a person reads, such as MR and PR descriptions, reports, summaries, status updates and questions to the user. Use when you write for a human reader, or when another skill asks for it.
---

# Writing for humans

Write for a colleague who reads fast and was not in your session. They have your text and nothing else. They do not have your context, your labels or your tool output.

For text that an agent reads, use `writing-for-agents`.

## Core principle

**Clarity comes first. Grammar, length, style and completeness can all give way to it. Accuracy never does.**

What can give way:

- **Formal grammar.** Fragments are fine ("Not committed yet."). So are contractions, starting with "But" or "So", and ending on a preposition.
- **Brevity.** Use more words when they help. Write two short sentences instead of one long one. Repeat the noun instead of a vague "it" or "this".
- **Variety.** Use the same word for the same thing every time. A synonym makes the reader ask if you mean a different thing.
- **Completeness.** Leave out what the reader does not need now. Link to it, or offer it.
- **Technical terms**, when a plain word is just as accurate for this reader: "wait for the lock", not "contend on the mutex".
- **Nuance in hedging.** Say the likely thing plainly, with one marker of how sure you are. Do not stack qualifiers.

What never gives way:

- **Exact facts.** Numbers, names, commands, file paths and error text stay exact.
- **Status.** Say what you verified, what you assumed and what you did not test.
- **Meaning.** A simpler word that changes the meaning is wrong. If no plain word fits, keep the term and explain it once.
- **The ask.** Say plainly what the reader must decide or do.

## Agent habits to drop

Agents write dense text. People read plain text faster.

| Habit | Fix |
|---|---|
| Rare words: leverage, utilize, orthogonal, salient, surface (as a verb), load-bearing | The common word: use, use, unrelated, important, show, essential |
| A pile of nouns with no verb | Say who does what. Give each sentence a verb. |
| Clauses chained with dashes or semicolons | One idea per sentence |
| Slashes or `+` for "and" or "or", arrows as verbs | Write the word |
| The condition first, the point last | The point first, then the reason |
| A label you made up in the session (Q3, "phase B", "the fixed point") | Say what it means, or define it once |
| Abstract nouns: "perform validation of" | The verb: "check" |

## Shape

- Start with the outcome or the answer.
- Use structure only when the content has a shape. A list suits parallel items. A table suits items you compare on the same points. Use headings only in long text.
- Give numbers, not adjectives: "3 of 40 tests fail", not "a few tests fail".
- End with the one decision or action the reader owes. If it is a question, ask it last, on its own line.

## Examples

**1. A pile of nouns** (a refactor review)

> Before: `runBatch` (`:91`) — 141 lines. The loop. Mixes worker lifecycle, cleanup defers, cancellation, retry forecasting + spans, strategy decisions, request construction, stats sampling, event sends, failpoints. **This is the one worth restructuring.**
>
> After: **`runBatch` (`batch.go:91`) is the one to restructure.** Its 141 lines do too many jobs at once: they start and stop workers, cancel work, decide when to retry, build requests, collect stats and send events.

**2. A dash chain that explains backwards** (a script fix)

> Before: Used ternary expressions instead of `if/else` blocks for the `line.new` calls, so the result is assigned to an untyped variable first, then pushed — this avoids the inline `array.push(arr, line.new(...))` pattern that Pine rejects.
>
> After: Pine rejects `array.push(arr, line.new(...))` on one line. So the script now stores the new line in a variable first, then pushes the variable.

**3. The point comes last** (a debugging update)

> Before: Whether a pre-dump captured the breakpoint, or the cleaner didn't find the probes at all, the pod logs from the run in progress should tell.
>
> After: One of two things went wrong: an earlier dump captured the breakpoint, or the cleaner did not find the probes. The logs from the current run will show which.

**4. Session shorthand** (a test baseline). The rewrite is longer, and clearer.

> Before: Baseline is green; the `go vet` warnings in the `*_test.go` files are pre-existing protobuf lock-copy noise in tests — not ours, not to be fixed here.
>
> After: All tests passed before I changed anything. `go vet` already warns about three test files, because they copy protobuf messages that contain a lock. Those warnings are not from this change, so I left them alone.

**5. Slashes and abstract nouns** (a version upgrade)

> Before: All local variables fully typed throughout — v6 requires/prefers this and it eliminates the inference ambiguity that caused v5's "Undeclared identifier" errors.
>
> After: Every local variable now has an explicit type. v6 expects this. It also stops the compiler from guessing the type wrong, which caused the "Undeclared identifier" errors in v5.

## Final pass

Before you send, read the text again as someone who missed the session:

- [ ] The first sentence gives the outcome or the answer.
- [ ] Each sentence has one idea and a verb.
- [ ] The reader knows every word, or the text explains it once.
- [ ] Every label from your session comes with its meaning.
- [ ] Every number, name, command and path is exact.
- [ ] The text keeps verified and unverified things apart.
- [ ] The ask comes last, in plain words.
