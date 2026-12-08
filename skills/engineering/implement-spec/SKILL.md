---
name: implement-spec
description: "Implement the result of /to-spec and /to-tickets in code."
disable-model-invocation: true
metadata:
  origin: adapted
  source: "mattpocock/skills implement-spec"
  source-url: "https://github.com/mattpocock/skills"
  license: "MIT, Copyright (c) 2026 Matt Pocock"
  changes: "Asks about commits and a draft MR up front, tracks a progress checklist, calls to-tickets when the spec has no tickets, runs the two review rounds of implement, opens the draft MR with mr, and reports with writing-for-humans."
---

You have been provided a spec. This spec should have tickets associated with it, describing how to implement the spec.

The issue tracker should have been provided to you (`docs/agents/issue-tracker.md`). If not, tell the user to run `/setup-eng-skills`.

The goal is the entire spec implemented on a single **integration branch**, with every ticket resolved the way the issue tracker closes work.

This run commits on ticket branches. If the repo's commit policy asks before commits, ask the user once, for the whole run. In the same question, ask: "Open a draft MR at the end?" A yes also approves the push that the MR needs.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

Communication to and from subagents should be sparse. Communicate primarily through **context pointers**: to the spec, tickets, research notes, and previous commits. Don't duplicate information already available via pointers.

**Implementer subagents** should be run in the background where possible for maximum concurrency.

## Steps

Copy this checklist into your task list tool if you have one, else into your response. Add one item per ticket. When you finish an item, check it off:

```
Implement-spec progress:
- [ ] 0. Asked about commits and a draft MR
- [ ] 1. Task graph read (tickets created with to-tickets if the spec had none)
- [ ] 2. Exploration notes saved (optional)
- [ ] 3. Integration branch created
- [ ] 4-6. <ticket ref> merged to the integration branch (one item per ticket)
- [ ] 7. Review rounds 1 and 2 done, fixes merged
- [ ] 8. Tickets resolved, integration branch reported, draft MR opened if the user said yes
- [ ] 9. Worktrees cleaned up
```

1. Read the spec and tickets to understand the task graph. If the spec has no tickets, call the Skill tool with `to-tickets` on the spec. Wait for the user to approve the breakdown and for the tickets to be published, then read the new task graph.

2. (optional) Use an **exploration subagent** to conduct any exploration required by the tickets - relevant codebase files or external documentation. Ensure the exploration subagent can save files - it should save its markdown notes in a directory outside the repo, accessible by all future subagents. This lets **implementer subagents** focus on implementation rather than exploration.

3. Create the integration branch.

4. Use **implementer subagents** to implement each ticket, each in its own worktree on its own branch. Each implementer subagent:
   - confirms its worktree is based on the integration branch before starting, and resets onto it if not;
   - calls the Skill tool with `tdd` to build the ticket;
   - merges the integration branch tip into its own branch before reporting done

5. Once an **implementer subagent** completes, merge its work to the integration branch with a **merger subagent**.

6. If this changes the **frontier** of available tickets, kick off more **implementer subagents** to work on the new tickets. This allows for maximum concurrency.

7. Once all tickets are complete, run the two review rounds of `implement` (its steps 5 to 9, in [`../implement/SKILL.md`](../implement/SKILL.md)) on the integration branch. Fix all issues raised by the code review in a single **implementer subagent**.

8. Resolve each ticket the way the issue tracker closes work. Load `writing-for-humans` with the Skill tool, then report the integration branch. If the user asked for a draft MR, call the Skill tool with `mr` on the integration branch to open it, and report its URL. Otherwise leave the push and the merge request to the user.

9. Clean up all **implementer subagent** worktrees.
