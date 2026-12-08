<!-- Adapted from mattpocock/skills setup-matt-pocock-skills/issue-tracker-local.md (MIT, (c) 2026 Matt Pocock). -->

# Issue tracker: Local Markdown

Specs and tickets for this repo live as markdown files in `.scratch/`.

## Conventions

- One feature per directory: `.scratch/<feature-slug>/`
- The spec is `.scratch/<feature-slug>/spec.md`
- One file per ticket at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01` in dependency order. Never write one combined tickets file.
- Each ticket file has a **Blocked by:** line (ticket numbers, or "None") and a **Status:** line (`todo`, `in-progress` or `done`).
- Comments go at the bottom of the file, under a `## Comments` heading.

## Operations

- **Ticket reference**: the file path, or `<feature-slug>#<NN>`. A branch for the feature carries `<feature-slug>` in its name.
- **Fetch a ticket**: read the ticket file and the feature's `spec.md`.
- **Start work**: set the status to `in-progress`.
- **Publish a spec**: write `.scratch/<feature-slug>/spec.md`. Create the directory if needed.
- **Publish tickets**: write one file per ticket under `.scratch/<feature-slug>/issues/`, blockers first, from the local ticket template in `to-tickets`.
- **Read the task graph**: the files in `issues/` and their **Blocked by:** lines. A ticket can start when every ticket it lists has the status `done`.
- **Link in an MR**: name the feature slug. `.scratch/` may not be in git, so do not link the file.
- **Finish**: set the status to `done` after you commit the work.
