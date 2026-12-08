---
name: address-mr-comments
description: "Address the unresolved threads on the current branch's MR or PR. Fix the valid ones, review the fixes, push, then reply on and resolve every thread. Use when the user asks to address or resolve MR or PR comments."
---

Every unresolved thread ends with a reply and a resolved state. A comment is a claim, not an order. Check it against the code before you act on it.

Copy this checklist into your task list tool, or into your response if you have none. Check off each step:

```
- [ ] 1. Threads gathered, fixed point noted
- [ ] 2. A verdict for every thread
- [ ] 3. Verdicts approved (skip in a blind run)
- [ ] 4. Fixes made, lint and tests pass
- [ ] 5. One review round, findings fixed
- [ ] 6. Committed and pushed
- [ ] 7. Every thread replied to and resolved
- [ ] 8. Reported
```

1. **Gather** the MR for the current branch and its unresolved threads, bot threads included. On GitLab: `glab mr note list --state unresolved -F json`. On GitHub: the `reviewThreads` with `isResolved: false`, through `gh api graphql`. Fetch the ticket as `docs/agents/issue-tracker.md` says. Note `HEAD` as the **fixed point**.
2. **Give each thread a verdict.** Check it against the code at `HEAD`, not the old diff. **Fix**: the claim holds. **Decline**: it does not, and you have the evidence. **Answer**: it is a question. **Ask the user**: it needs a product decision that the code cannot settle.
3. **Approve.** Show one table of thread, verdict and reason. One approval covers the fixes, the push, the replies and the resolved threads. Do not ask again. In a **blind run**, skip this step and ask nothing. Give each "ask the user" thread the smallest safe fix, or decline it. Say in its reply that you decided without the user.
4. **Fix** the threads with the verdict "fix". Call the Skill tool with `tdd` for a fix that changes behaviour. Run lint and tests until they pass.
5. **Review once.** Call the Skill tool with `review-panel` from the fixed point. The fix threads are the spec. The declined threads are "decided, do not raise again". Fix the findings as step 7 of [`../implement/SKILL.md`](../implement/SKILL.md) says. Do not start a second round.
6. **Commit and push**, in the style of the repo's history.
7. **Reply and resolve** every thread. Call the Skill tool with `writing-for-humans` first. A reply says what changed with the commit's short SHA, or why you declined, or the answer. On GitLab: `glab mr note create --reply <discussion-id> -m <reply>`, then `glab mr note resolve <discussion-id>`. If these experimental commands fail, use `glab api` on the discussion. On GitHub: `addPullRequestReviewThreadReply`, then `resolveReviewThread`.
8. **Report** to the user. List the threads for each verdict and the review findings you did not fix. In a blind run, list each decision you made for the user. Give the commit and the MR link.
