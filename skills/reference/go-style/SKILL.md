---
name: go-style
description: "Go style: Google's Go Style Guide as the baseline, what overrides it, plus naming, types, comments, constants, package layout, and checking a claim before making it. Use when writing or reviewing Go, or reporting work complete."
---

# Go style

Every name, type, comment and status report is a claim. A reviewer checks
those claims against the code. Make each one true first.

**Core test:** can I point at the line that makes this true? If not, the claim
is wrong, unchecked, or belongs somewhere else.

## The baseline: Google's Go style

Write Go the way Google's guide describes, and treat Effective Go and the
standard library as the worked examples of it. Three documents, in their own
order of authority:

1. **[Style Guide](https://google.github.io/styleguide/go/guide)** — the
   principles. Definitive.
2. **[Style Decisions](https://google.github.io/styleguide/go/decisions)** —
   specific rulings: naming, receivers, error strings, test structure.
3. **[Best Practices](https://google.github.io/styleguide/go/best-practices)**
   — patterns for recurring problems. Encouraged, not required.

Its principles rank in this order, and the order is the point:

**clarity → simplicity → concision → maintainability → consistency**

Earlier beats later. Concision never buys itself clarity, and consistency
never overrides the four above it — though a genuine tie is worth breaking in
favour of matching what is already there.

## What overrides it

Google's guide is the default, not the last word. Anything written down for
*this* code beats it, most specific first:

1. **This skill**, and any other skill or rule the repository ships
   (`.claude/skills`, `.agents/skills`, `.agents/rules`).
2. **The repository's own documents** — `CLAUDE.md`, `AGENTS.md`, `docs/`,
   and a package's own doc comment.
3. **The surrounding package.** Consistency within a package matters more
   than consistency with the guide, where the difference is small and stays
   inside that package. It stops mattering the moment a change would spread
   the deviation, deepen it, or hide a bug.
4. **Google's guide**, for everything the three above leave unsaid — which is
   most of it.

Two limits on that. A local convention overrides the guide's *mechanics*, not
its principles: no house rule makes unclear code acceptable. And an override
has to be written down. "The team prefers it" is not a rule, and neither is
one file that happens to do it differently. The same bar applies to review
findings: a style difference that no written rule forbids, and that changes
no behaviour, is not a finding.

When a repository document and this skill disagree, the repository wins: it
was written by the people who maintain that code. Say so in the review rather
than silently following one of them.

## Helper conventions

These are defaults, not universals. Check what the codebase already uses
before applying them, and follow that instead where it differs.

Express searches and filters with `samber/lo` rather than hand-written loops:
`lo.Find` for the first match, `lo.SomeBy` for any match, `lo.Filter` and
`lo.MaxBy` for a narrowed set and its best element. Use `slices.Contains` for
plain equality. Keep a loop only where it does real work per element, or where
the helper would obscure it.

Check the codebase for the helper set already in use before adding a
dependency.

## Before writing a name

A name claims what the thing does. Check it against every call site, not only
the one in front of you.

Three ways a name lies:

- **It describes one caller.** A helper named for a lookup, used by operations
  too.
- **It claims knowledge the code does not have.** A function that only knows
  A contradicts B cannot name itself after who is at fault. A component that
  sees a missing record cannot say the record is gone, only that it may be.
- **It is narrower than its use.** A name with "source" in it, already called
  on the destination path.

`onX` reads as a void handler. If it returns a value callers must keep, rename
it or name the return value.

## Before modelling a type

A type earns its place by protecting an invariant. Give it the behaviour that
enforces one, and callers can no longer break it:

- A marker that must be matched but never read gets its own `Error()`, so its
  wording cannot reach the message.
- A value with a rule about when it is valid gets a constructor, so no caller
  can build an invalid one.

A struct that protects nothing is a tuple with a name. If every consumer reads
the fields separately, return the values instead.

Prefer objects over long parameter lists. Do not wrap types you do not own
just to add methods: a wrapper that enforces nothing is a layer to read
through.

Write total functions: nil-safe, no partially-valid states, composable. A
function that marks a value should accept the unmarked one and decide, so
callers do not branch.

Do not import `Result[T]` or `Option[T]` shapes into Go. Without higher-kinded
types they become structs you unwrap by hand at every call site, and they
break `errors.Is` and `errors.As`, which the error chain depends on. Go's
idiom for the same discipline is `(T, bool)` and a wrapped `error`.

Take the discipline, not the encoding.

## Before writing a comment

**If code needs a comment to be understood, that is usually a code smell.**
Extract a named function. A comment that explains what a block does is a
function waiting for a name.

Keep only what the code cannot say:
- why two forms of a check are both necessary
- why an order matters
- where a copied constant came from
- a consequence somewhere else in the system

Remove restatements of the signature. Remove narration of the next lines.
Remove text that describes behaviour no longer present.

A long comment about how two packages relate is documentation in the wrong
place. Move it to `docs/`. Do not shorten it.

Code that follows another project ("as containerd does", "like the kubelet",
the same algorithm as runc or CRIU) links to that code on GitHub. Pin the
link to the tag of the version in `go.mod`, or to a commit, with line numbers:
`https://github.com/containerd/containerd/blob/v2.2.9/core/mount/mount_linux.go#L327-L380`.
A link to `main` drifts. Find the file in the module cache
(`go env GOMODCACHE`) to get the exact path and lines. The cache holds many
versions: open the one `go.mod` names. Drop a major-version suffix such as
`/v2` from the module path to get the GitHub path.

## Before adding a constant or error string

Check it against the source that emits it: the vendored module, the other
repository, or the published reference. Code that *consumes* a value shows how
a caller treats it, not what it means.

Four ways this goes wrong, all seen in one review:

- **Invented.** A plausible constant that no component emits.
- **Wrong by inference.** A value read as a teardown marker from its consumers,
  where the reference says it marks a replacement starting up. The opposite.
- **Stale.** A key renamed in the upstream major version, so detection never
  ran.
- **Never matched.** A shipped substring that the upstream never emitted.

Cite the source in the comment. Use a GitHub URL for upstream code, and
`repo/path/file.go:LINE` for another repository.

## Before creating a file or package

Count the call sites first.

- Two call sites ten lines apart in one file: write a local function.
- One caller and a test file: you probably do not need a package.
- A struct whose only consumer unpacks both fields at once: return the values.
- A function that only delegates to one other: remove it.

Separate different concerns even when the code is small. Knowledge of one
subsystem does not belong behind another subsystem's predicate. But do not
split on size alone.

A build tag copied from a neighbouring file is also a claim. Check that *this*
file needs it. One such tag hid a portability bug instead of preventing it.

## Before crossing a component boundary

Each deployable owns its own types. The contract between two of them is their
declared interface: the proto, the API schema, the published package. A Go
type shared through an internal package is not a contract.

Prefer structure over text, in this order:

1. A typed value the receiver can match.
2. A declared field on the contract, when the transport flattens types.
3. Matching text, only where the producer is a process that writes prose, and
   then only at the boundary that owns it.

Text matching dies without warning when the producer rewords. Decide at the
edge that has the typed answer, and carry the verdict across.

## Before reporting work complete

Run the command. Paste the output. "Tests pass" without a run is a claim
without evidence.

Then check that the claim still holds:
- A summary item repeated across turns may already be fixed. Check it again
  before you repeat it.
- Change the implementation and check that the test fails. A test that stays
  green when you invert the logic tests nothing.
- Read the result of any bulk rename. Blind replacements produce
  `IsFooIf(true, x)` and duplicated table entries.

## Before answering a review remark

Not every review remark is right, and a good reviewer knows it. Agreement
without a check wastes the review.

Check the claim. Then answer with what you found. Three remarks in one review,
all worth checking:

- *"only used in tests"*: it had a production caller under a renamed file.
- *"this is just a formatting call"*: it was conditional, and the plain form
  would leave a dangling separator.
- *"move these errors to that package"*: the error came from a third component,
  not from either.

Agreement produces a wrong change. A check often finds a different, real
problem nearby. Each of those three did.
