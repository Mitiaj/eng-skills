# eng-skills

Engineering workflow skills for coding agents: per-repo setup, test-first implementation, and a review panel that adapts to the repo. Most of the workflow ideas come from [mattpocock/skills](https://github.com/mattpocock/skills).

## Requirements

- An issue tracker per repo: **Jira** or **local markdown** in `.scratch/`. `/setup-eng-skills` asks which.
- For Jira only: the [TWG CLI](https://developer.atlassian.com/platform/teamwork-graph/twg-cli/getting-started/installation/) (Atlassian Teamwork Graph), installed, logged in, with its skills: `brew install --cask teamwork-graph-cli`, then `twg setup`. A `.scratch/` repo does not need it.

## Install

Pick one per agent. Both give you every skill.

**Any agent, through [skills.sh](https://skills.sh):**

```sh
npx skills@latest add <owner>/eng-skills -g
```

`-g` installs for your user, so the skills work in every repo. Update with `npx skills@latest update`.

**Claude Code plugin:**

```
/plugin marketplace add <owner>/eng-skills
/plugin install eng-skills@eng-skills
```

Plugin skills carry the plugin prefix, for example `/eng-skills:setup-eng-skills`.

## Per-repo setup

Run `/setup-eng-skills` once in each repo. It asks for the issue tracker and writes `docs/agents/issue-tracker.md`. For Jira, it checks TWG and asks for the board. It finds the facts the workflow needs (commands, commit policy, test conventions, mock boundaries) in `AGENTS.md`, `CLAUDE.md` and `.claude/rules/`. It writes only what the repo does not already say, into one rule file, `eng-skills.md`. If the repo has no `GLOSSARY.md`, it offers to draft one for the review panel's glossary reviewer. It shows you every draft first and never commits.

## Skills

| Skill | Invoked by | What it does |
|---|---|---|
| `setup-eng-skills` | you | Configures a repo for the workflow. |
| `grilling` | you, agent | Interviews you relentlessly about a plan or design, one question at a time, each with a recommended answer. |
| `grill-me` | you | Starts `grilling`. |
| `grill-with-docs` | you | `grilling` plus `domain-modeling`: updates the glossary and ADRs as decisions settle. |
| `domain-modeling` | you, agent | Builds and sharpens the domain model: `GLOSSARY.md` and ADRs. |
| `to-spec` | you | Turns the conversation into a spec and publishes it to the issue tracker: a Jira story or a `.scratch/` spec. |
| `to-tickets` | you, `implement-spec` | Breaks a spec into tracer-bullet tickets (Jira sub-tasks or `.scratch/` files) with their blocking edges, ready for `implement-spec`. |
| `implement` | you, agent | Builds one ticket, spec or described change test-first, then reviews it in two rounds. |
| `implement-spec` | you | Builds a spec's tickets in parallel on one integration branch, then reviews the whole in two rounds. |
| `tdd` | you, `implement` | The red → green loop, one vertical slice per cycle, following the repo's test rule. |
| `review-panel` | you, `implement` | Reviews the changes since a fixed point with parallel reviewers. Runs only the reviewers that fit the repo and the diff, plus the repo's own. |
| `mr` | you, agent | Writes the MR or PR title (Conventional Commit) and description (problem, solution, flow and timeline charts, evidence, merge danger), then opens it after your approval. |
| `show-me` | you | Explains the current topic visually: pseudocode, call trees, file trees, Mermaid flow, sequence and gantt charts, diffs, or a focused HTML page. `mr` uses its views. From humanlayer/skills. |
| `retro` | you | Reviews a coding session and suggests improvements to the agent's environment: rules, reviewers, checks, navigation. |
| `writing-for-agents` | you, agent | How to write skills, rules and `AGENTS.md` so agents follow them reliably. |
| `writing-for-humans` | you, agent | How to write text people read: MR descriptions, reports, questions. Clarity first: grammar and length can give way, accuracy never. `mr`, `implement`, `implement-spec`, `retro` and setup use it for their output, and the comment-wording reviewer for code comments. |
| `go-style` | agent, reviewers | Go style: Google's guide as the baseline, the repo's rules on top, plus naming, comments and claims. |
| `code-review-checklists` | agent, reviewers | Defect checklists for C and Go diffs, and the tools that catch each class. The review panel runs it on Go and C changes. Vendored from alirezarezvani/claude-skills. |
| `asd-ste100` | agent, reviewers | Simplified Technical English rewrites and a linter, for text an agent must not misread. Vendored, with its own MIT license. |

## License

MIT. Adapted third-party work keeps its own notice: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
