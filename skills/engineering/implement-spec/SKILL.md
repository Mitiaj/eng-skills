---
name: implement-spec
description: "Implement a spec and its tickets in code: a Jira epic, or a .scratch feature."
disable-model-invocation: true
---

<!-- Adapted from mattpocock/skills implement-spec (MIT, (c) 2026 Matt Pocock). See THIRD_PARTY_NOTICES.md. -->

You have been provided a spec. This spec should have tickets associated with it, describing how to implement the spec.

Read the spec and its tickets as the issue tracker doc (`docs/agents/issue-tracker.md`) says: a Jira epic and its child tickets, or a `.scratch/` feature. Its "Read the task graph" operation gives the blocking edges. If the doc is missing, tell the user to run `/setup-eng-skills`.

The goal is the entire spec implemented on a single **integration branch**.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

Communication to and from subagents should be sparse. Communicate primarily through **context pointers**: to the spec, tickets, research notes, and previous commits. Don't duplicate information already available via pointers.

**Implementer subagents** should be run in the background where possible for maximum concurrency.

This run commits on ticket branches. If the repo's commit policy asks before commits, ask the user once, for the whole run. In the same question, ask: "Open a draft MR at the end?" A yes also approves the push that the MR needs.

## Steps

Copy this checklist into your task list tool if you have one, else into your response. Add one item per ticket. When you finish an item, check it off:

```
Implement-spec progress:
- [ ] 0. Asked about commits and a draft MR
- [ ] 1. Task graph read
- [ ] 2. Exploration notes saved (optional)
- [ ] 3. Integration branch created
- [ ] 4-6. <ticket ref> merged to the integration branch (one item per ticket)
- [ ] 7. Review rounds 1 and 2 done, fixes merged
- [ ] 8. Integration branch reported, draft MR opened if the user said yes
- [ ] 9. Worktrees cleaned up
```

1. Read the spec and tickets to understand the task graph.

2. (optional) Use an **exploration subagent** to conduct any exploration required by the tickets - relevant codebase files or external documentation. Ensure the exploration subagent can save files - it should save its markdown notes in a directory outside the repo, accessible by all future subagents. This lets **implementer subagents** focus on implementation rather than exploration.

3. Create the integration branch.

4. Use **implementer subagents** to implement each ticket, each in its own worktree on its own branch. Each implementer subagent:
   - confirms its worktree is based on the integration branch before starting, and resets onto it if not;
   - calls the Skill tool with `tdd` to build the ticket;
   - merges the integration branch tip into its own branch before reporting done

5. Once an **implementer subagent** completes, merge its work to the integration branch with a **merger subagent**.

6. If this changes the **frontier** of available tickets, kick off more **implementer subagents** to work on the new tickets. This allows for maximum concurrency.

7. Once all tickets are complete, run the two review rounds of `implement` (its steps 5 to 9, in [`../implement/SKILL.md`](../implement/SKILL.md)) on the integration branch. Fix all issues raised by each round in a single **implementer subagent**.

8. Report the integration branch. If the user asked for a draft MR, call the Skill tool with `mr` on the integration branch to open it, and report its URL. Otherwise leave the push and the merge request to the user. Leave the final state of the tickets to the user.

9. Clean up all **implementer subagent** worktrees.
