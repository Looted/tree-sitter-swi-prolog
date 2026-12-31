---
title: CI must fail if fewer than 99.5% of top-level terms in SWI-Prolog's own boot/ and library/ sources parse without errors.
status: open
text_ref: readme:README.md#L30
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l29
  - lane:strict
semantic_text: CI must fail if fewer than 99.5% of top-level terms in SWI-Prolog's own boot/ and library/ sources parse without errors.
logic_claims:
  - CLAIM-AA6721CEB10806BB
semantic_clauses:
  - CI must fail if fewer than 99.5% of top-level terms in SWI-Prolog's own boot/ and library/ sources parse without errors.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 2abcfb325fd73429482eb1882701d781c68aa4bb5226f8c164d0c79cceb8cfc3
semantic_inventory:
  - claim_key: CLAIM-AA6721CEB10806BB
    claim_text: CI must fail if fewer than 99.5% of top-level terms in SWI-Prolog's own boot/ and library/ sources parse without errors
    role: normative
    status: modeled
    span:
      start: 0
      end: 119
origin:
  kind: import
  ref: 'readme:README.md#L29; why and merge: Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:27:19.009Z'
firmness: firm
required_evidence: asserted
id: REQ-AUTO-068378E78CCF8A38
type: req
rationale: So the parser handles the Prolog that real SWI-Prolog projects are written in, not only ISO core (README, line 7).
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
---
CI must fail if fewer than 99.5% of top-level terms in SWI-Prolog's own boot/ and library/ sources parse without errors.

## Why this changed

On 2026-12-31 Piotr approved merging REQ-AUTO-54C43C681D60ACFD into this rule. That rule ("The parser must parse the Prolog that real SWI-Prolog projects are written in, not only ISO core") answered the same question and was proved by this rule's corpus gate, so it is now this rule's why, and this rule supersedes it.

## Source

> CI parses SWI-Prolog's own `boot/` and `library/` sources and fails if fewer than 99.5% of top-level terms parse without errors. On SWI-Prolog's current `boot/` and `library/` 99.88% of terms parse cleanly, and on the full SWI-Prolog 10.0.2 library with packages (413 files, about 240,000 lines) 99.91%; the rest use prefix operators their files declare themselves.

Source: tree-sitter-swi-prolog README - README.md#L30