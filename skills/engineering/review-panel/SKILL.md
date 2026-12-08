---
name: review-panel
description: "Reviews the changes since a fixed point with a panel of independent reviewers. Each file in reviewers/ runs as one parallel subagent. Use when reviewing a branch, a PR or work-in-progress changes, and after an implementation."
metadata:
  origin: own
  source: "reviewers/spec.md and reviewers/standards.md from mattpocock/skills code-review; reviewers/pr-review-expert.md from alirezarezvani/claude-skills pr-review-expert"
  source-url: "https://github.com/mattpocock/skills, https://github.com/alirezarezvani/claude-skills"
  license: "MIT, Copyright (c) 2026 Matt Pocock; MIT, Copyright (c) 2025 Alireza Rezvani"
---

Every file in [`reviewers/`](reviewers/) is one reviewer, and the repo can add its own in `docs/agents/reviewers/`. Each runs as its own subagent so no reviewer anchors on another's findings.

Skill names below are bare. When eng-skills runs as a plugin, prefix them with `eng-skills:`.

## 1. Pin the fixed point

Use the fixed point from the user (SHA, branch, tag). If the user gave none, use the merge-base with the main branch: `git merge-base HEAD origin/<main>`, with `<main>` from `git symbolic-ref refs/remotes/origin/HEAD`.

Run `git rev-parse <fixed-point>` and `git diff --stat <fixed-point>...HEAD`. A bad ref or an empty diff stops the review here.

Record the diff command (`git diff <fixed-point>...HEAD`, three-dot) and the commit list (`git log <fixed-point>..HEAD --oneline`).

## 2. Find the spec

Collect every source below that exists. The spec is all of them together.

1. A path, ticket or MR the user passed.
2. **The open merge or pull request for this branch.** Run `git remote get-url origin` to pick the host, then:
   - GitLab: `glab mr view <branch> -F json`. If that finds nothing, try `glab mr list --source-branch=<branch> --all -F json`.
   - GitHub: `gh pr view <branch> --json title,body,url`.

   Use the title and description. Follow any ticket reference or linked issue in them (`Closes #123`: `glab issue view 123` or `gh issue view 123`).
3. A ticket reference in the branch name, commit messages or the MR, in the form `docs/agents/issue-tracker.md` gives. Fetch it as that doc says.
4. A spec under `docs/` or `.scratch/` that matches the branch or feature.

If the CLI fails, try the next route before giving up:

- `glab` config error: run it again with `GLAB_CONFIG_DIR` pointing to a new temporary directory. `glab` then reads the token from `GITLAB_TOKEN` when the environment has it.
- No CLI, or still failing: call the REST API with `curl`. GitLab: `https://<host>/api/v4/projects/<url-encoded project path>/merge_requests?source_branch=<branch>`. GitHub: `https://api.github.com/repos/<owner>/<repo>/pulls?head=<owner>:<branch>`. This works without a token for public repositories.

If every route fails, note the last error in the review header and continue with the other sources. A failed lookup is not the same as "no MR".

If you find nothing, ask the user once. "No spec" is a valid answer. The `spec` reviewer then reports "no spec available".

## 3. Run the panel

List the packaged `reviewers/*.md` and the repo's `docs/agents/reviewers/*.md`.

- A repo file with a new name is an extra reviewer.
- A repo file with the name of a packaged reviewer is a **supplement**. That reviewer gets both files, the packaged one first. Where they disagree, the repo file wins.
- A supplement whose first line is `Replaces: packaged` replaces the packaged file.

A reviewer file can start with two header lines. Check them, and print a skip line instead of starting the reviewer when one fails:

- `Applies to:` globs. Match them against the base name of each file in `git diff --name-only <fixed-point>...HEAD`. No match: `SKIPPED: <reviewer> — no <globs> files in the diff`.
- `Requires:` one or more repo conditions joined by `or`. A condition is `<file> exists` or `<file> contains <text>`. The line holds when any condition holds. False: `SKIPPED: <reviewer> — <condition> is false`.

A reviewer that loads a skill you do not have prints `SKIPPED: <reviewer> — skill <name> not installed`.

In **one message**, start one foreground subagent per remaining reviewer file. Each prompt holds only context pointers:

- the absolute path of the reviewer file, and of its supplement if there is one, with: "Read this file and follow it."
- the absolute path of [`severity.md`](severity.md), with: "Rate every finding with this scale. The two files are your whole brief."
- the diff command and the commit list. For a reviewer with an `Applies to:` line, also the matching files, with: "Review only these files."
- the spec (fetched text or path), or "no spec available".
- the "decided, do not raise again" list, if the caller passed one. Each reviewer drops findings that match an entry.

Done when every reviewer file returned a report or printed a skip.

## 4. Aggregate

Print one `## <reviewer name>` section per reviewer, verbatim or lightly cleaned. Keep the sections separate. Each reviewer is a separate axis, and a merged or reranked list lets one axis mask another.

End with one line per reviewer: its MUST, SHOULD and NIT counts, and its worst finding. Then the totals across reviewers per severity.

## Adding a reviewer

Add `reviewers/<name>.md` to this skill, or `docs/agents/reviewers/<name>.md` to one repo: a self-contained brief. A language-specific reviewer starts with an `Applies to:` line of globs, e.g. `Applies to: *.go`, and can add a `Requires:` line. The brief says what to check, how each kind of finding maps to a severity, how to cite findings, and a word limit. The panel picks it up with no other change.
