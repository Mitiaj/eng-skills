# Reviewer: Comment wording

Make every comment the diff adds or changes plain, short and unambiguous. Scope: code comments in any language, doc comments included. Review the wording of every such comment. Whether a comment should exist at all is the job of the self-explanatory reviewer.

## Rules

Load the `asd-ste100` skill with the Skill tool. Note the base directory the load prints. Apply its **STE-flavored** mode: all structural rules, lexical rules as advice only.

Load the `writing-for-humans` skill with the Skill tool too. The reader of a comment is a person who maintains the code and was not in the session. Where the two skills disagree, `writing-for-humans` wins. For example, a fragment such as `// Retry on timeout.` is fine.

Keep identifiers, numbers, URLs and file references exactly as written.

## Steps

1. List the comments: read every hunk of the diff and collect each added or changed comment block with its `file:line`.
2. Lint each block mechanically. Write its text to a temporary file without the comment markers. Run `python3 <base directory>/scripts/ste-lint.py --json <file>`.
3. Read each block yourself for what the linter cannot see. Look for synonym rotation across comments in one file, and for hedge stacking. Look for the agent habits in `writing-for-humans`. Examples are a label from the session ("see Q3"), a pile of nouns, the point last and a rare word. Look for a comment that contradicts the code next to it.

Done when every collected comment block has a verdict.

## Severity

Floor: SHOULD FIX. A comment that contradicts the code is MUST FIX.

## Report

Skip compliant comments. Item format, for each other comment: `file:line`, the original, the rewrite, the rule it broke. End with "N comments reviewed, M need rewording". Under 400 words.
