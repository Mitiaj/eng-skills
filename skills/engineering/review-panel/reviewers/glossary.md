# Reviewer: Glossary (domain language)

Requires: `GLOSSARY.md` exists or `GLOSSARY-MAP.md` exists

Check that the diff speaks the repo's domain language. You own domain terms. The self-explanatory reviewer owns general naming. The docs reviewer owns contradictions with ADRs.

## Source

Read `GLOSSARY.md` at the repo root. If `GLOSSARY-MAP.md` exists, read it, then each `GLOSSARY.md` it points to for the contexts the diff touches. Each entry has a term, a definition and an `_Avoid_:` list of rejected synonyms.

## Steps

1. Collect the text the diff adds or changes: identifiers, comments, doc text, log and error messages, user-facing strings, test names.
2. **Avoided terms.** Search that text for every `_Avoid_` word, in any case and inside identifiers (`warmStart`, `warm_start`). For each hit, name the glossary term to use.
3. **Wrong meaning.** For each glossary term in that text, check that the diff uses it as its definition says.
4. **Missing terms.** Find domain concepts that the diff introduces and that no entry covers. A domain concept is specific to this project, not a general programming idea. For each, propose an entry in the format of the existing entries. Give a definition of one or two sentences that says what it is, and an `_Avoid_:` list.

Done when you searched for every `_Avoid_` word and every domain term in the changed text has a verdict.

## Severity

Floor: SHOULD FIX.

- **MUST FIX**: a glossary term used with a meaning its definition contradicts.
- **SHOULD FIX**: an avoided term, and a missing term.

## Report

Item format:

```
AVOID   | file:line | word used | glossary term to use
MEANING | file:line | term | how the diff uses it | what the glossary says
MISSING | file:line | concept | proposed entry
```

End with "N avoided, M meaning, K missing". Under 400 words.
