# Severity

Every finding carries exactly one severity. You set it with this scale. Your reviewer file can set a **floor** for its findings: a finding never goes below its floor.

- **MUST FIX**: the change is wrong or breaks a written rule. The merge waits for it. Examples:
  - wrong behaviour, or a security problem
  - a breach of the repo's documented rules (`AGENTS.md`, `CLAUDE.md`, its rules folder)
  - a breaking change with no migration path
  - a doc statement the diff made false
  - an acceptance criterion no test proves
  - a name or comment that states something false
- **SHOULD FIX**: the change works but costs the next reader. Fix it in this branch. Examples:
  - a missing doc, a vague name
  - a comment to delete, reword or extract
  - a code smell, a loop a helper says more clearly
- **NIT**: optional. A taste call or a small gain. The author may skip it with no reason.

If you are unsure between two levels, pick the higher one and say why in one line.

## Report layout

Group findings under `### MUST FIX`, `### SHOULD FIX` and `### NIT`, in that order. Leave out an empty group. Inside a group, use the item format your reviewer file gives.
