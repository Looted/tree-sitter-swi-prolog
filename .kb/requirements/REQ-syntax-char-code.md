---
title: A 0'c character code parses as one node
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:46:59.881Z'
text_ref: readme:README.md#L12
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l12
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: A `0'c` character code must parse as one `char_code` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: ecdd24c3e0650895dc61cf8a97e87f6b9fa26372add0145d1a65711a72585fdc
semantic_inventory:
  - claim_key: CLAIM-2F9481620A72A719
    claim_text: A `0'c` character code must parse as one `char_code` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 57
logic_claims:
  - CLAIM-2F9481620A72A719
id: REQ-syntax-char-code
type: req
semantic_clauses:
  - A `0'c` character code must parse as one `char_code` node.
---
A `0'c` character code must parse as one `char_code` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-2A03F61D571A151C, which mixed seven kinds of literal, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> strings, back-quoted strings, `0'c` character codes, radix integers (`16'FF`), digit groups (`1 000 000`), rationals (`1r3`) and special floats (`1.0Inf`)

Source: tree-sitter-swi-prolog README - README.md#L12

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
