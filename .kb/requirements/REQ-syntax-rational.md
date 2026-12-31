---
title: A rational parses as one node
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:47:11.893Z'
text_ref: readme:README.md#L12
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l12
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: A rational such as `1r3` must parse as one `rational` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: f2d0288344fddbb06c9e5f626104ee7d4400326784d2f0c4b794fe2aeccc1406
semantic_inventory:
  - claim_key: CLAIM-23188961D27133E5
    claim_text: A rational such as `1r3` must parse as one `rational` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 58
logic_claims:
  - CLAIM-23188961D27133E5
id: REQ-syntax-rational
type: req
semantic_clauses:
  - A rational such as `1r3` must parse as one `rational` node.
---
A rational such as `1r3` must parse as one `rational` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-2A03F61D571A151C, which mixed seven kinds of literal, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> strings, back-quoted strings, `0'c` character codes, radix integers (`16'FF`), digit groups (`1 000 000`), rationals (`1r3`) and special floats (`1.0Inf`)

Source: tree-sitter-swi-prolog README - README.md#L12

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
