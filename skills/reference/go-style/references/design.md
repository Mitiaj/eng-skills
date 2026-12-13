# Go design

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
