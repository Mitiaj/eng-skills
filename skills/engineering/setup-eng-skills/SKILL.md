---
name: setup-eng-skills
description: "Configure this repo for the eng-skills workflow: pick the issue tracker (Jira or local .scratch markdown), and fill the gaps in the agent rules. Run once per repo, and again to update."
disable-model-invocation: true
---

# Setup eng-skills

The workflow skills take repo facts from what the agent already reads: `AGENTS.md`, `CLAUDE.md` and the rules in `.claude/rules/`. This skill finds each fact the workflow needs and writes only the **gaps** into one rule file, `eng-skills.md`. A fact the repo already states stays in its place. A second copy drifts.

The skills that touch tickets (`implement`, `implement-spec`, `review-panel`, `mr`, `to-spec`, `to-tickets`) follow `docs/agents/issue-tracker.md`. This skill writes it.

Explore, present what you found, get the user's approval of each draft, then write.

## 1. Issue tracker

If `docs/agents/issue-tracker.md` exists, from an earlier run or from `setup-matt-pocock-skills`, show its title and ask to keep it. Recommend keeping it.

Otherwise ask which tracker the repo uses:

- **Jira**, through the TWG CLI. Recommend it when `command -v twg` prints a path.
- **Local markdown** in `.scratch/`. Recommend it when the repo has `.scratch/`, or no Jira.

For Jira, run these checks. On the first failure, stop: give the user the fix, and tell them to run `/setup-eng-skills` again after it.

| Check | Fix for the user |
|---|---|
| `command -v twg` prints a path. | Install the TWG CLI: `brew install --cask teamwork-graph-cli`, or the installer at https://developer.atlassian.com/platform/teamwork-graph/twg-cli/getting-started/installation/ |
| `twg` is in your available skills. | `! twg setup` (installs the TWG skills and logs in) |
| `twg doctor -o json` shows valid auth and API access. | `! twg setup --force-auth` |

The user runs `twg setup` and `twg login`. The twg skill reserves both for the user.

Then ask for the board link. Read the site and the project key from the link (`https://<site>/jira/software/[c/]projects/<KEY>/boards/<id>`). Check the board through the `twg` skill. Ask if the repo also takes tickets from other projects, and add those keys.

Done when the user chose a tracker. For Jira, also when all three checks pass and the board exists.

## 2. Explore

Read what exists. Assume nothing.

- `AGENTS.md` and `CLAUDE.md`. Follow `@` imports. Note any `## Agent skills` block.
- Rules. Find the folder Claude Code loads: `.claude/rules/`. If it is a symlink, note its target (for example `.agents/rules/`). For each rule, read its `paths:` and its first lines. If rules exist in `.agents/rules/` and no `.claude/rules` link points there, Claude Code does not load them. Note it.
- `Makefile`, `Taskfile.yml`, `justfile`, `package.json` scripts, and the manifests (`go.mod`, `package.json`, `pyproject.toml`, `Cargo.toml`).
- Whether `setup-matt-pocock-skills` is in your available skills.
- The `PreToolUse` hooks in `~/.claude/settings.json`. Note any hook that already blocks attribution lines in commits, for example `block-attribution.sh`.
- An `eng-skills.md` rule from an earlier run.
- `GLOSSARY.md` or `GLOSSARY-MAP.md` at the root, and `docs/adr/`.

Done when every row of the fact table below has a source or is a gap.

## 3. Fact table

The workflow needs these facts. Mark each with the place where the repo states it (`file:line`), or **gap**.

| Fact | Used by |
|---|---|
| Lint command | implement |
| Test command for the full suite | implement, tdd |
| Run-one-test command, with a `{test}` slot | tdd |
| Commit policy | implement |
| Test conventions: the rule that covers test files | tdd, review-panel |
| Mock boundaries and how the repo generates mocks | tdd |

The repo states a fact when `AGENTS.md`, `CLAUDE.md` or a rule says it. One plain lookup also settles a fact: a `lint` target in the `Makefile` settles the lint command. The skills get the main branch and the code host from git themselves. Leave both out.

## 4. Ask

One section at a time. Lead each with your recommended answer, so the user can accept it in a word.

**A. Gaps.** For each gap, propose a value with its evidence (the `Makefile` target, the command in CI, the import that shows a boundary). The user accepts or changes it. With no commit policy anywhere, recommend "ask the user before every commit".

**B. Rules loading.** If rules live in `.agents/rules/` and nothing links them, offer the link `.claude/rules -> ../.agents/rules`.

**C. Matt's setup.** If `setup-matt-pocock-skills` is available and `docs/agents/` does not exist, say in one line that `/setup-matt-pocock-skills` configures Matt's skills. It is optional for this workflow.

**D. Glossary.** Skip this section if the repo has `GLOSSARY.md` or `GLOSSARY-MAP.md`. Otherwise, offer to start a `GLOSSARY.md`. It gives the review panel's glossary reviewer the domain language to check. Draft 5 to 15 terms that are specific to this project, in the format of [`../domain-modeling/GLOSSARY-FORMAT.md`](../domain-modeling/GLOSSARY-FORMAT.md). Take them from `AGENTS.md`, `docs/`, the ADRs and the core type names. Show the terms one at a time. Keep each term the user approves. If the user declines, or approves no term, write no glossary.

**E. Attribution hook (optional).** Skip this section if a hook from the exploration already blocks attribution lines. Otherwise, offer the hook from `no-commit-attribution`. It blocks commits, git notes, and MR or PR text that carry a co-author trailer or an AI credit line. It works for the user in every repo, not only in this one. Recommend it only if the user wants that rule.

## 5. Draft, approve, write

Show the user a draft of every change:

- `docs/agents/issue-tracker.md` from [`issue-tracker-jira.md`](issue-tracker-jira.md) or [`issue-tracker-local.md`](issue-tracker-local.md), with the site, keys and board filled in for Jira. Skip it when the user kept the existing file.
- `eng-skills.md` from [`eng-skills-rule.md`](eng-skills-rule.md), with the gaps only. Its home is the folder Claude Code loads rules from. Write through a symlink to the real folder.
- A pointer, only if neither `AGENTS.md` nor `CLAUDE.md` already tells agents to read the rules folder and `docs/agents/issue-tracker.md`. Add it as `### Engineering skills` inside `## Agent skills`: "Repo facts for the eng-skills workflow are in `<rules folder>/eng-skills.md`, and the issue tracker in `docs/agents/issue-tracker.md`. If your harness does not load rules, read both before you start." Edit `CLAUDE.md` if it exists and holds more than an `@AGENTS.md` import, else `AGENTS.md`. If neither file exists, ask which one to create.
- The rules link from section B, if the user accepted it.
- `GLOSSARY.md` from section D, with the approved terms only.
- The hook from section E, if the user accepted it. Copy [`../no-commit-attribution/scripts/block-attribution.sh`](../no-commit-attribution/scripts/block-attribution.sh) to `~/.claude/hooks/block-attribution.sh` and make it executable. Add one entry to the `PreToolUse` list in `~/.claude/settings.json`: matcher `Bash`, command `"$HOME/.claude/hooks/block-attribution.sh"`. Keep every other setting. Show the diff of `settings.json` before you write it.

Let the user edit the drafts. Then write. Leave the commit to the user.

On a later run, rewrite `eng-skills.md` whole, because this skill owns it. Change any other file only through a draft the user approved.

## 6. Report

Load `writing-for-humans` with the Skill tool. Then report. List each fact with its source: the file that states it, or `eng-skills.md`. Name the tracker. List the files you wrote.
