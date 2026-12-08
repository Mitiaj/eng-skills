<!-- Adapted from mattpocock/skills setup-matt-pocock-skills/issue-tracker-local.md (MIT, (c) 2026 Matt Pocock). -->

# Issue tracker: Local Markdown

Specs and tickets for this repo live as markdown files in `.scratch/`.

## Conventions

- One feature per directory: `.scratch/<feature-slug>/`
- The spec is `.scratch/<feature-slug>/spec.md`
- One file per ticket at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01` in dependency order. Never write one combined tickets file.
- Each ticket file starts with a `Status:` line (`todo`, `in-progress` or `done`) and a `Blocked by:` line (`NN, NN`, or `none`).
- Comments go at the bottom of the file, under a `## Comments` heading.

## Operations

- **Ticket reference**: the file path, or `<feature-slug>#<NN>`. A branch for the feature carries `<feature-slug>` in its name.
- **Fetch a ticket**: read the ticket file and the feature's `spec.md`.
- **Start work**: set `Status: in-progress`.
- **Publish a spec**: write `.scratch/<feature-slug>/spec.md`. Create the directory if needed.
- **Publish tickets**: write one file per ticket under `.scratch/<feature-slug>/issues/`, blockers first, from the template below.
- **Read the task graph**: the files in `issues/` and their `Blocked by:` lines. A ticket can start when every ticket it lists has `Status: done`.
- **Link in an MR**: name the feature slug. `.scratch/` may not be in git, so do not link the file.
- **Finish**: set `Status: done` after you commit the work.

## Ticket template

```markdown
# <NN>: <Ticket title>

Status: todo
Blocked by: none

## What to build

The end-to-end behaviour this ticket makes work, from the user's perspective.

## Acceptance criteria

- [ ] Criterion 1
```
