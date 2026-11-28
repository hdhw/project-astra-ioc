# Contributing to project astra

This repository documents malware families for defensive use. Every dossier
must stay inside the safety boundaries in the root README and SECURITY.md.

## Ground rules

- No malware, no binaries, no working source, no buildable payloads, no
  deployment or operating instructions. Hashes, domains, configs and
  behavioral notes only.
- One canonical dossier per family, at `Families/<Name>/README.md`. Before
  adding a family, check the index in `Families/README.md` and this rule;
  rebrands belong in the existing dossier's alias list unless they are a
  genuinely distinct codebase (state the evidence).
- Cite every factual claim. Primary sources (vendor research, MITRE,
  Malpedia, abuse.ch, CISA) beat summaries. If you could not verify it, mark
  it unverified in the text instead of writing it as fact.
- Never invent indicators. Only publish hashes, domains, IPs or URLs that a
  cited source shows, or that first-party static analysis produced.
- Preserve first-party dossiers (DarkSideRAT, RATon): reference material
  never overwrites first-party analysis.

## Dossier template

Each dossier uses this structure; sections stay even when the answer is
"not verified from sources reviewed this pass":

1. Title + one-line description (blockquote, attributed to its source)
2. Overview: aliases, category, platform, first appearance, development
   status, tracking classification
3. Technical profile
4. Capabilities and behavior
5. MITRE ATT&CK (only mappings you can cite; otherwise say so)
6. Indicators of Compromise (grouped: hashes, domains, IPs, URLs, registry;
   never fabricated; live feeds named)
7. Detection and analysis
8. References
9. Last reviewed (a real date)

## Adding a family

1. `mkdir Families/<Name>` and write `README.md` on the template.
2. Add a row to the right category table in `Families/README.md`.
3. Run `node tools/validate.js` and fix anything it flags.
4. Commit with a message naming the families added.

## Validation

`node tools/validate.js` checks that every family folder has a README, that
required sections exist, that index links resolve to real folders, and that
index rows match the actual directory contents. It prints counts by
category. Keep it dependency-free.
