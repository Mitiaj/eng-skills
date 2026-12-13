# eng-skills

Engineering workflow skills for coding agents: per-repo setup, test-first implementation, and a review panel that adapts to the repo. Most of the workflow ideas come from [mattpocock/skills](https://github.com/mattpocock/skills).

## Requirements

- An issue tracker per repo: **Jira** or **local markdown** in `.scratch/`. `/setup-eng-skills` asks which.
- For Jira only: the [TWG CLI](https://developer.atlassian.com/platform/teamwork-graph/twg-cli/getting-started/installation/) (Atlassian Teamwork Graph), installed, logged in, with its skills: `brew install --cask teamwork-graph-cli`, then `twg setup`. A `.scratch/` repo does not need it.

## Install

Install the pack one way only. With two copies of a skill, the agent cannot tell which one to load.

### Recommended: the installer

```sh
npx github:mitiaj/eng-skills
```

It needs Node.js 18 or later. It asks:

1. **All skills, or choose.** To choose, pick skills one by one, or select a group name (`engineering`, `productivity`, `reference`) to take the whole group.
2. **Confirm.** It adds every skill that your picks need, and shows which skill needs each one. For example, `implement` brings `tdd`, `review-panel` and `mr`.
3. **Agents.** It installs with `npx skills`, which asks which agents to link the skills to.
4. **The optional attribution hook**, for Claude Code. It skips this question if you already have such a hook. See below.

### Claude Code: the plugin

```
/plugin marketplace add mitiaj/eng-skills
/plugin install eng-skills@eng-skills
```

This gives you every skill, with no choice. Plugin skills carry the plugin prefix, for example `/eng-skills:setup-eng-skills`.

Update with `/plugin marketplace update eng-skills`. Remove with `/plugin uninstall eng-skills@eng-skills`.

### Any agent: `npx skills`

```sh
npx skills@latest add mitiaj/eng-skills -g
```

`-g` installs for your user, so the skills work in every repo. The CLI asks which agents to link the skills to, for example Claude Code, Codex or Cursor.

- See the skills before you install: `npx skills@latest add mitiaj/eng-skills --list`
- Install only some: `npx skills@latest add mitiaj/eng-skills -g --skill tdd --skill review-panel`. This adds no dependencies. [`installer/deps.json`](installer/deps.json) lists what each skill needs.
- Update: `npx skills@latest update -g`
- Remove one: `npx skills@latest remove tdd -g`

### Then, in each repo

Run `/setup-eng-skills`. The next section says what it does.

### Optional: the attribution hook

The hook blocks commits, git notes, and MR or PR text that carry a `Co-Authored-By:` trailer or a "Generated with Claude Code" line. No install method turns it on without asking. The installer and `/setup-eng-skills` both offer it. The installer saves your old `~/.claude/settings.json` as `settings.json.bak`, and setup shows you the change first.

To install it by hand, copy `skills/engineering/no-commit-attribution/scripts/block-attribution.sh` from this repo to `~/.claude/hooks/`, make it executable, and add this entry to the `PreToolUse` list in `~/.claude/settings.json`:

```json
{
  "matcher": "Bash",
  "hooks": [
    { "type": "command", "command": "\"$HOME/.claude/hooks/block-attribution.sh\"" }
  ]
}
```

## Per-repo setup

Run `/setup-eng-skills` once in each repo. It asks for the issue tracker and writes `docs/agents/issue-tracker.md`. For Jira, it checks TWG and asks for the board. It finds the facts the workflow needs (commands, commit policy, test conventions, mock boundaries) in `AGENTS.md`, `CLAUDE.md` and `.claude/rules/`. It writes only what the repo does not already say, into one rule file, `eng-skills.md`. If the repo has no `GLOSSARY.md`, it offers to draft one for the review panel's glossary reviewer. It also offers the optional attribution hook, if you have no such hook yet. It shows you every draft first and never commits.

## Skills

| Skill | Invoked by | What it does |
|---|---|---|
| `setup-eng-skills` | you | Configures a repo for the workflow. |
| `grilling` | you, agent | Interviews you relentlessly about a plan or design, one question at a time, each with a recommended answer. |
| `grill-me` | you | Starts `grilling`. |
| `grill-with-docs` | you | `grilling` plus `domain-modeling`: updates the glossary and ADRs as decisions settle. |
| `what` | you | "That didn't land": the agent explains its last message again, with the missing context, in plain words. From Matt's `wait-what`. |
| `domain-modeling` | you, agent | Builds and sharpens the domain model: `GLOSSARY.md` and ADRs. |
| `codebase-design` | you, agent | Vocabulary and principles for deep modules: small interfaces, clean seams, testing through the interface. Its `GO.md` maps them to Go idioms. |
| `to-spec` | you | Turns the conversation into a spec and publishes it to the issue tracker: a Jira story or a `.scratch/` spec. |
| `to-tickets` | you, `implement-spec` | Breaks a spec into tracer-bullet tickets (Jira sub-tasks or `.scratch/` files) with their blocking edges, ready for `implement-spec`. |
| `implement` | you, agent | Builds one ticket, spec or described change test-first, then reviews it in two rounds. |
| `implement-spec` | you | Builds a spec's tickets in parallel on one integration branch, then reviews the whole in two rounds. |
| `tdd` | you, `implement` | The red → green loop, one vertical slice per cycle, following the repo's test rule. |
| `review-panel` | you, `implement` | Reviews the changes since a fixed point with parallel reviewers. Runs only the reviewers that fit the repo and the diff, plus the repo's own. |
| `mr` | you, agent | Writes the MR or PR title (Conventional Commit) and description (what and why, approach with the options considered, diagram, where to look, merge danger, evidence), then opens it after your approval. |
| `address-mr-comments` | you, agent | Checks each unresolved MR or PR thread, fixes the valid ones, reviews only the fixes with `review-panel`, commits and pushes, then replies on and resolves every thread. Asks you once to approve its verdicts. |
| `address-mr-comments-blindly` | you | The same, with no questions: it decides every thread itself, pushes, and resolves all threads. |
| `no-commit-attribution` | agent, hook | Keeps Co-Authored-By trailers and Claude Code attribution out of commits, notes, and MR or PR text. `/setup-eng-skills` offers its optional hook, which blocks them. |
| `show-me` | you | Explains the current topic visually: pseudocode, call trees, file trees, Mermaid flow, sequence and gantt charts, diffs, or a focused HTML page. Uses `blueprint` for animated explainers, if you have it. `mr` uses its views. From humanlayer/skills. |
| `retro` | you | Reviews a coding session and suggests improvements to the agent's environment: rules, reviewers, checks, navigation. |
| `writing-for-agents` | you, agent | How to write skills, rules and `AGENTS.md` so agents follow them reliably. |
| `writing-for-humans` | you, agent | How to write text people read: MR descriptions, reports, questions. Clarity first: grammar and length can give way, accuracy never. `what`, `mr`, `address-mr-comments`, `implement`, `implement-spec`, `retro` and setup use it for their output, and the comment-wording reviewer for code comments. |
| `go-style` | agent, reviewers | Go style: the repo's rules first, then this skill, then Google's guide. Its `references/` cover design, names and comments, and loop helpers. `tdd` loads it when a `go.mod` covers the change, and three reviewers check against it. |
| `code-review-checklists` | agent, reviewers | Defect checklists for C and Go diffs, and the tools that catch each class. The review panel runs it on Go and C changes. Vendored from alirezarezvani/claude-skills. |
| `asd-ste100` | agent, reviewers | Simplified Technical English rewrites and a linter, for text an agent must not misread. Vendored, with its own MIT license. |

### Optional companion: blueprint

[intincrab/blueprint](https://github.com/intincrab/blueprint) draws a mechanism as an animated sheet, one part at a time. If it is installed, `show-me` uses it for flows that are easier to watch than to read, and `mr` can add a GIF of the core flow to the description. Without it, both use Mermaid. The installer does not include it:

```bash
npx skills add intincrab/blueprint
```

The GIF export also needs Playwright: see the install section of its README.

## Where the skills come from

**Own** means written for this pack. **Unchanged** means copied as is. **Modified** means copied, then changed as the last column says. The licenses are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

| Skill | Origin | Source | What changed |
|---|---|---|---|
| `setup-eng-skills` | Own | Modelled on Matt's `setup-matt-pocock-skills`. Its `issue-tracker-local.md` adapts Matt's. | New: picks Jira or `.scratch/`, checks TWG for Jira, fills only the gaps in the repo's rules, offers a glossary. |
| `grilling` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `grilling` | One question per message instead of a round. |
| `grill-me` | Unchanged | [mattpocock/skills](https://github.com/mattpocock/skills) `grill-me` | None. |
| `grill-with-docs` | Unchanged | [mattpocock/skills](https://github.com/mattpocock/skills) `grill-with-docs` | None. |
| `what` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `wait-what` | Renamed. Uses `writing-for-humans` instead of ASD-STE100. |
| `domain-modeling` | Unchanged | [mattpocock/skills](https://github.com/mattpocock/skills) `domain-modeling` | None. |
| `codebase-design` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `codebase-design` | Added `GO.md`: the terms, examples and test stand-ins in Go. Matt's files are unchanged. |
| `to-spec` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `to-spec` | Our issue tracker doc and setup, no triage label, `show-me` views for seams and decisions. |
| `to-tickets` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `to-tickets` | The same, plus a `show-me` sketch of the blocking graph. Model-invocable, so `implement-spec` can call it. |
| `implement` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `implement` | Issue tracker doc, `tdd`, two `review-panel` rounds, draft MR offer, progress checklist, report with `writing-for-humans`. |
| `implement-spec` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `implement-spec` | Up-front question about commits and a draft MR, progress checklist, `to-tickets` when the spec has no tickets, the review rounds of `implement`, draft MR through `mr`, report with `writing-for-humans`. |
| `tdd` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `tdd` | One failing table entry per cycle, the repo's test rule and run-one-test command, Go defaults in `references/go.md`, `go-style` loaded when a `go.mod` covers the change. |
| `review-panel` | Own | Reviewers `spec` and `standards` adapt [mattpocock/skills](https://github.com/mattpocock/skills) `code-review`. Reviewer `pr-review-expert` adapts [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills). | New: parallel reviewers chosen by the repo and the diff, plus the repo's own reviewers. |
| `mr` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `pr` | What and why, approach, diagram, where to look, merge danger and evidence layout. Conventional Commit title, Mermaid charts checked with `mmdc`, optional `blueprint` GIF of a core flow, opens with `glab` or `gh`, draft mode, `writing-for-humans`. |
| `address-mr-comments` | Own | None. | New. |
| `address-mr-comments-blindly` | Own | None. | New. |
| `no-commit-attribution` | Own | None. | New. The hook also covers `glab mr`. |
| `show-me` | Modified | [humanlayer/skills](https://github.com/humanlayer/skills) `show-me` (Dex Horthy) | Added the gantt view and the optional `blueprint` view. |
| `retro` | Modified | [mattpocock/skills](https://github.com/mattpocock/skills) `retro` | Findings point at `review-panel` reviewers and the repo's rules folder. Presents with `writing-for-humans`. |
| `writing-for-agents` | Unchanged | [mattpocock/skills](https://github.com/mattpocock/skills) `writing-for-agents` | None. |
| `writing-for-humans` | Own | None. | New. |
| `go-style` | Own | None. | New. |
| `code-review-checklists` | Own | Its `references/` come from [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills). | One path fix in `references/go.md` and `references/c.md`. |
| `asd-ste100` | Unchanged | `asd-ste100` by Dustin Yuchen Teng (MIT) | None. Keeps its own `LICENSE`. |

## License

MIT. Adapted third-party work keeps its own notice: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
