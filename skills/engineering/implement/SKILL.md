---
name: implement
description: "Implement a spec or ticket test-first, then review it with the review-panel skill in two rounds. Use when the user asks to implement, build or fix a ticket or a spec."
---

<!-- Adapted from mattpocock/skills implement (MIT, (c) 2026 Matt Pocock). See THIRD_PARTY_NOTICES.md. -->

1. If the user passed a ticket, fetch it as the issue tracker doc (`docs/agents/issue-tracker.md`) says, and state its title. Without that doc, stop and send the user to `/setup-eng-skills`. If the reference is ambiguous, ask. If the work has no acceptance criteria, draft them and ask the user to approve them.
2. Start work on the ticket as the issue tracker doc says. On the main branch, create a branch named like the repo's recent branches, with the ticket reference.
3. Call the Skill tool with `tdd` and build the work through its loop.
4. Run the repo's lint and test commands. Done when both pass.
5. Note the fixed point: the merge-base with the main branch.
6. **Review round 1.** Call the Skill tool with `review-panel`, passing the fixed point and the spec or ticket.
7. **Fix round 1.** Fix every MUST FIX. If you think a MUST FIX is wrong, leave it and give it to the user with your reason. Fix every SHOULD FIX, or decline it with a one-line reason. Act on a NIT only if it is cheap. Keep the declined list. Run the lint and test commands. Done when both pass.
8. **Review round 2.** Call `review-panel` again with the same fixed point. Fixes for one reviewer can break the area of another, so the whole panel runs again. Pass the declined list as "decided, do not raise again".
9. **Fix round 2.** Same as step 7. Do not start a third round. Anything round 2 raised that you did not fix goes to the user.
10. Report to the user: what each round fixed, the declined list, and any open findings. Commit as the repo's commit policy says (see `AGENTS.md`), in the style of the repo's history.
