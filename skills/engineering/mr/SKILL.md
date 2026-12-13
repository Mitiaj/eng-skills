---
name: mr
description: "Write an MR or PR title and description: what and why, approach, diagram, where to look, merge danger, evidence. Use when the user asks to write or open an MR or PR for the current branch."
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
- The decisions and the options considered for each. Look in this session: a grilling, the spec's implementation decisions, the review rounds. Look in the ADRs that the diff adds or changes, and in the commit messages.
- The callers and consumers of what the diff changes: search the repo for each changed exported symbol, endpoint, event, schema and config key. Note the consumers outside the repo that the docs or the ticket name.
- The failure modes of the change, and the test or run that covers each one.
- An open MR or PR for this branch (`glab mr view` or `gh pr view`). If one exists, the open use updates its description instead of opening a second one.

## 2. Title

A Conventional Commit: `type(scope): summary`. Take the types and scopes the main branch's history uses (`git log --oneline -30 origin/<main>`). The merge squashes the branch, so this title becomes the commit on the main branch.

## 3. Description

```markdown
<ticket line>

## What & why

## Approach

**<Decision>.** Chose <option>, because <reason>. Also considered: <option> (<why not>), <option> (<why not>).

## Diagram

## Where to look

- `<file>`: <what to check, and why it is risky>

Skim: <boilerplate>

## Merge danger

**Door:** <one-way or two-way>

**If this is wrong:** <what breaks, and how you would notice>

**Who calls us:** <callers and consumers>

## Evidence

<before and after>

**Failure modes:**

- <mode> → <test or run that covers it>

**Not tested:** <mode> (<why>)
```

- **Ticket line**: the "Link in an MR" form from the issue tracker doc, only when there is a ticket.
- **What & why**: 2 to 3 lines. First what is wrong or missing and who it hurts, with numbers where they exist. Then what this MR does about it.
- **Approach**: how the change works, in a few lines. Then one entry for each important decision: hard to reverse, or a choice that a reviewer would question. Record only options that someone really considered. Do not invent alternatives after the fact. With no other option considered, leave out "Also considered". If an ADR records the decision, link the ADR in one line instead.
- **Diagram**: Mermaid, from the views in [`../show-me/SKILL.md`](../show-me/SKILL.md). Use a `flowchart` or `sequenceDiagram` when the MR changes control flow, data flow, or which component talks to which. Show before and after when behaviour changes. Add a `gantt` when timing matters: timeouts, windows, races, latency, the order of phases.
- **Blueprint**: an animated drawing of the MR's core flow, above the Mermaid chart, which stays. Make one only when the `blueprint` skill is installed and the user asks for it, or the MR adds or redesigns a core flow that a reviewer must follow step by step. Call the Skill tool with `blueprint`: name the one mechanism, tell it to choose the framing itself, and ask for a GIF, because an MR cannot run its JavaScript, and a PNG of the finished sheet for step 4. Use only parts, steps and numbers that the diff or the evidence shows. Keep the scene and the exports outside the repo. If the export fails, continue with Mermaid alone and tell the user.
- **Where to look**: the core files to review carefully, five at most, in reading order, each with its reason. "Skim" names the boilerplate in groups: generated code, renames, fixtures, lockfiles. Leave out "Skim" when there is none.
- **Merge danger**: a two-way door is cheap to roll back. A one-way door is not: destructive actions, data migrations, hard-to-reverse decisions. "Who calls us" names the callers and consumers from step 1, or says that the search found none.
- **Evidence**: before and after. A screenshot is the best evidence for a visual change. Next best is execution: the test that failed and now passes, output, measurements. Under "Failure modes", list only modes that a test or a run covered. Every other mode from step 1 goes under "Not tested". Leave out a label that has no entries.

Every MR has What & why, Merge danger and Evidence. Leave out an Approach, Diagram or Where to look section that does not fit, heading included. A dependency bump or a docs-only MR has none of them.

## 4. Check the charts

If `command -v mmdc` prints a path, render each Mermaid block with it. Fix every block until it renders. Without `mmdc`, read each block against the Mermaid syntax for its chart type.

If there is a blueprint, read the PNG. Every part and step must match the diff.

## 5. Approve, push, open

Show the user the title, the description and the path of the blueprint GIF, if there is one. Wait for approval or edits.

If there is a blueprint, get it into the description after the approval:

- GitLab: `glab api projects/:id/uploads --form "file=@<path>"`. Put the `markdown` value of the response at the top of the Diagram section.
- GitHub: `gh` cannot attach an image. Open the PR without it, then give the user the file path and ask them to drag the file into the description.

Then push the branch (`git push -u origin HEAD`) and open the MR with only the title and the description: `glab mr create --title <title> --description <description> --yes`, or `gh pr create --title <title> --body <description>` on GitHub. For a draft, add `--draft` to either command. The project's defaults set the rest: squash, branch removal, reviewers, assignee. For an existing MR, update its description (`glab mr update --description`, `gh pr edit --body`).

Report the URL.
