# Reviewer: Upgrade impact

What happens to a customer right after they upgrade to this change, and does the version number warn them?

## Range

Customers skip releases, so every release in the range is a starting point. The range starts at:

- the oldest version in production, if `AGENTS.md` or `CLAUDE.md` names one
- otherwise the 30th newest release, or the newest release older than 6 months, whichever is older

`git tag -l --merged HEAD --sort=-creatordate --format='%(creatordate:short) %(refname:short)'` lists the releases. Ignore pre-releases.

If there are no release tags, or the diff changes nothing that ships (only tests, docs or CI), report exactly that and stop.

## Checks

1. **Contracts.** List what the diff changes that outlives the old process or that others depend on: files on disk, stored objects and their fields, labels, annotations, object names, wire formats, APIs, config keys, flags, defaults. A revert or a removed fallback counts: released versions already wrote the old form.
   For each one, find every form it had in the range, not only the one before the diff. `git log --oneline <range start>..HEAD -- <path>` lists the changes, `git describe --contains <commit>` gives the first release of each, and `git show <release>:<path>` shows the form.
2. **Scenarios.** Upgrade from each form while the customer's application is:
   - idle
   - mid-work: an operation that the old version started, finished by the new one
   - half upgraded: old and new parts talk to each other
   - set up with non-default config
   - rolled back: the old version reads what the new one wrote
3. **Version number.** If a tool computes the version from commits (semantic-release, release-please or similar), read its config and work out the release this change gets from its title. Flag a mismatch:
   - an incompatible change with no breaking marker
   - a change that customers notice, under a type that releases nothing, such as `chore` or `refactor`

   Offer both ways out: the exact new title with the version it produces, or the code that keeps the promise. On 0.x, say if the marker jumps to 1.0.0.

Done when every contract has a verdict for every form and scenario.

## Severity

- **MUST FIX**: from at least one release in the range, the upgrade fails, needs a manual step, or harms a running application or its data. Also a version number that hides an incompatible change.
- **SHOULD FIX**: the harm is smaller, or one step is unchecked. Name it.

## Report

First line: the range, why it starts there, and `<current title type> → <release it produces>`.

Then who is affected. One row per group of releases with the same impact, never one per release. The rows cover the whole range, unaffected releases included:

```
upgrade from | what the customer sees | worst severity
```

Then the severity groups. Report each problem once, with its releases as ranges (`v1.4.0–v1.9.2`). At most five findings, worst for the customer first. No findings is a valid result. Item format:

```
file:line | upgrade from | scenarios | steps to the harm | fix
```

Under 400 words. Leave out the checks that hold.
