---
name: mr
description: "Write a merge request or pull request title and description: problem, solution, flow and timeline charts, evidence, merge danger. Use when the user asks to write an MR or PR description, or to open an MR or PR for the current branch."
metadata:
  origin: adapted
  source: "mattpocock/skills pr"
  source-url: "https://github.com/mattpocock/skills"
  license: "MIT, Copyright (c) 2026 Matt Pocock"
  changes: "Writes merge requests: Conventional Commit title, a problem, solution, flow, timeline, evidence and merge danger layout, Mermaid charts checked with mmdc, opened with glab or gh, a draft mode, and writing-for-humans."
---

Two uses:

- **Write only.** The user asks for the description: do steps 1 to 4, then show the title and description.
- **Open.** The user runs `/mr` or asks to open the MR: do every step.
- **Draft.** `implement` or `implement-spec` calls this skill at its end, because the user asked for a draft MR before the work started. Do every step. That answer is the approval in step 5, so do not wait for it. Open the MR as a draft.

Before you write, load `writing-for-humans` with the Skill tool and follow it. Skip preambles. Keep prose brief. Use the domain language of `GLOSSARY.md` when the repo has one.

## 1. Gather

- The main branch (`git symbolic-ref refs/remotes/origin/HEAD`), the commits since the merge-base, and the diff.
- The ticket: a ticket reference in the branch name or the commits, in the form `docs/agents/issue-tracker.md` gives. Fetch it as that doc says. Without the doc, write the MR without a ticket.
- From this session, if `implement` ran: the acceptance criteria, the test runs, what the review rounds fixed.
- An open MR or PR for this branch (`glab mr view` or `gh pr view`). If one exists, the open use updates its description instead of opening a second one.

## 2. Title

A Conventional Commit: `type(scope): summary`. Take the types and scopes the main branch's history uses (`git log --oneline -30 origin/<main>`). The merge squashes the branch, so this title becomes the commit on the main branch.

## 3. Description

```markdown
<ticket line>

## Problem

## Solution

## Flow

## Timeline

## Evidence

## Merge Danger

**Door:** <one-way or two-way>

**Blast Radius:** <one word>
```

- **Ticket line**: the "Link in an MR" form from the issue tracker doc, only when there is a ticket.
- **Problem**: what is wrong or missing, and who it hurts. Give numbers where they exist.
- **Solution**: what this MR does, and why this way and not the obvious other way.
- **Flow**: a Mermaid `flowchart` or `sequenceDiagram`, from the views in [`../show-me/SKILL.md`](../show-me/SKILL.md). Before and after when behaviour changes. Include it when the MR changes control flow, data flow, or which component talks to which.
- **Timeline**: a Mermaid `gantt`, from the views in [`../show-me/SKILL.md`](../show-me/SKILL.md). Include it when timing matters: timeouts, windows, races, latency, the order of phases.
- **Evidence**: before and after. A screenshot is the best evidence for a visual change. Next best is execution: the test that failed and now passes, output, measurements.
- **Merge Danger**: a two-way door is cheap to roll back. A one-way door is not: destructive actions, data migrations, hard-to-reverse decisions. The blast radius is what the merge can affect. Consider every consumer.

Leave out a Flow or Timeline section that does not fit, heading included. A dependency bump or a docs-only MR has neither.

## 4. Check the charts

If `command -v mmdc` prints a path, render each Mermaid block with it. Fix every block until it renders. Without `mmdc`, read each block against the Mermaid syntax for its chart type.

## 5. Approve, push, open

Show the user the title and the description. Wait for approval or edits.

Then push the branch (`git push -u origin HEAD`) and open the MR with only the title and the description: `glab mr create --title <title> --description <description> --yes`, or `gh pr create --title <title> --body <description>` on GitHub. For a draft, add `--draft` to either command. The project's defaults set the rest: squash, branch removal, reviewers, assignee. For an existing MR, update its description (`glab mr update --description`, `gh pr edit --body`).

Report the URL.
