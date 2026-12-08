# Codebase design in Go

Read this in a Go repo. It maps the vocabulary in [SKILL.md](SKILL.md) to Go. The repo's own rules and the `go-style` skill win where they say more.

## The terms in Go

| Term | In Go |
|---|---|
| **Module** | A function, a type with its methods, or a package. The package is the usual unit: its exported names are the interface, and its unexported names are the implementation. |
| **Interface** | Everything a caller must know. That is the exported names and their doc comments, and the errors (`ErrNotFound`, `errors.Is`, `errors.As`). It is also what cancelling the `context.Context` does, whether it is safe for concurrent use, and who closes what. The Go `interface` keyword is only one part of it. |
| **Seam** | Usually a small interface type that the consumer declares, next to the code that uses it. A function value, `io.Reader`, `io.Writer`, `fs.FS`, `http.RoundTripper` or a `func() time.Time` clock can also be a seam. |
| **Adapter** | A concrete type that satisfies the interface at the seam: the production client, or the fake in a test. |

## Go idioms that agree with the principles

- **"The bigger the interface, the weaker the abstraction"** (Go proverb). A deep package has few exported names and small interfaces.
- **Declare an interface where you use it**, not where you implement it. Give it only the methods the consumer calls.
- **Do not export an interface only so that tests can mock it.** That is a seam with one adapter: a hypothetical seam.
- **Accept interfaces, return concrete types.** The constructor takes its dependencies, `NewSyncer(store Store, now func() time.Time)`, and does not create them.
- **Put implementation packages under `internal/`**, so code outside the module cannot import them.
- **Avoid grab-bag packages** such as `util`, `common` and `helpers`. They are shallow: many unrelated names, and nothing they hide.
- **Apply the deletion test to small packages.** A package with one caller and one exported function is often a pass-through.

## Dependency categories in Go

The categories of [DEEPENING.md](DEEPENING.md), with the Go stand-ins:

| Category | Go stand-ins |
|---|---|
| In-process | None. Test through the exported names. |
| Local-substitutable | `t.TempDir()`, `testing/fstest.MapFS`, `net/http/httptest`, `net.Pipe`, `google.golang.org/grpc/test/bufconn`, an embedded or containerised database |
| Remote but owned | An interface that the consumer declares for the client (or the generated gRPC client interface), with an in-memory adapter for tests. Use `bufconn` when the test must cover the transport. |
| True external | An interface that the consumer declares, with a fake. Or a generated mock, if the repo's rules say how to generate mocks. |

## Tests at the interface

- **Write tests in the external test package** (`package foo_test`). Then the tests use only the exported names, the same as callers do. Use `package foo` only for internal seams that the module's own tests need.
- **Treat `export_test.go` as a signal.** It exposes unexported names to tests, so the tests reach past the interface. Check if the test can go through the exported names instead.
- **Inject time.** Pass a clock or a `func() time.Time`. Wait on a channel or a context, not on `time.Sleep`.

## The testability examples in Go

The examples in [SKILL.md](SKILL.md), in Go:

```go
// Testable: the caller passes the dependency.
func ProcessOrder(ctx context.Context, order Order, payments PaymentGateway) error

// Hard to test: the function creates its own dependency.
func ProcessOrder(ctx context.Context, order Order) error {
	payments := stripe.NewClient(os.Getenv("STRIPE_KEY"))
	// ...
}
```

```go
// Testable: returns a result.
func Discount(cart Cart) Money

// Hard to test: changes the cart as a side effect.
func ApplyDiscount(cart *Cart)
```
