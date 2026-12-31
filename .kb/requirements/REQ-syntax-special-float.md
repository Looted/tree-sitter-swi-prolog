---
title: A special float parses as one float node
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:47:15.911Z'
text_ref: readme:README.md#L12
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l12
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: A special float such as `1.0Inf` must parse as one `float` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: db21136200c0df1d1435a8fab932a94f6dfcfa80662ff9113efd57b1c4e4e656
semantic_inventory:
  - claim_key: CLAIM-F1BC06EEB0742D16
    claim_text: A special float such as `1.0Inf` must parse as one `float` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 63
logic_claims:
  - CLAIM-F1BC06EEB0742D16
id: REQ-syntax-special-float
type: req
semantic_clauses:
  - A special float such as `1.0Inf` must parse as one `float` node.
---
A special float such as `1.0Inf` must parse as one `float` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-2A03F61D571A151C, which mixed seven kinds of literal, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> strings, back-quoted strings, `0'c` character codes, radix integers (`16'FF`), digit groups (`1 000 000`), rationals (`1r3`) and special floats (`1.0Inf`)

Source: tree-sitter-swi-prolog README - README.md#L12

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
