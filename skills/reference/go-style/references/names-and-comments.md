# Names and comments

These rules hold in any language. The last section is for Go modules.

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
the same algorithm as runc or CRIU) links to that code on GitHub. Pin the link
to the version the project depends on, or to a commit, with line numbers:
`https://github.com/containerd/containerd/blob/v2.2.9/core/mount/mount_linux.go#L327-L380`.
A link to `main` drifts.

## Upstream links in Go

The version is the one in `go.mod`. Find the file in the module cache
(`go env GOMODCACHE`) to get the exact path and lines. The cache holds many
versions: open the one `go.mod` names. Drop a major-version suffix such as
`/v2` from the module path to get the GitHub path.
