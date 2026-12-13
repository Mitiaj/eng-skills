---
name: go-style
description: "Go style: which rules win (the repo's, then this skill, then Google's Go Style Guide), plus types, constants, package layout, component boundaries, names, comments and loop helpers. Use when writing or reviewing Go."
---

# Go style

Every name, type and comment is a claim. A reviewer checks those claims
against the code. Make each one true first.

**Core test:** can I point at the line that makes this true? If not, the claim
is wrong, unchecked, or belongs somewhere else.

## Which rule wins

Most specific first:

1. **The repository's written rules**: `AGENTS.md`, `CLAUDE.md`, its rules
   folder and skills, `docs/`, and a package's own doc comment.
2. **This skill.**
3. **The surrounding package**, where the difference is small and stays inside
   that package. It stops counting the moment a change would spread the
   deviation, deepen it, or hide a bug.
4. **Google's Go style**, for everything the first three leave unsaid, which
   is most of it: the
   [Style Guide](https://google.github.io/styleguide/go/guide) (principles,
   definitive), then
   [Style Decisions](https://google.github.io/styleguide/go/decisions)
   (specific rulings), then
   [Best Practices](https://google.github.io/styleguide/go/best-practices)
   (encouraged, not required).

Google ranks its principles, and earlier beats later:
**clarity → simplicity → concision → maintainability → consistency**.

Two limits:

- A local rule overrides the guide's mechanics, not its principles. No house
  rule makes unclear code acceptable.
- An override has to be written down. "The team prefers it" is not a rule, and
  neither is one file that does it differently. A style difference that no
  written rule forbids, and that changes no behaviour, is not a review finding.

## References

When you write Go, read all three before the first edit. When you review, read
the ones your brief names.

- [`references/design.md`](references/design.md): types, constants and error
  strings, files and packages, component boundaries.
- [`references/names-and-comments.md`](references/names-and-comments.md):
  names and comments, in any language.
- [`references/helpers.md`](references/helpers.md): when a standard library or
  `samber/lo` helper replaces a loop.
