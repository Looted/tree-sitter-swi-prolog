---
title: A radix integer parses as one integer node
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:47:03.843Z'
text_ref: readme:README.md#L12
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l12
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: A radix integer such as `16'FF` must parse as one `integer` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 4d650e5e6215c1842b01e6767f3f8a04b2b945c4ae5fec45a20bf2deede5f2be
semantic_inventory:
  - claim_key: CLAIM-35C1576D7ECFB775
    claim_text: A radix integer such as `16'FF` must parse as one `integer` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 64
logic_claims:
  - CLAIM-35C1576D7ECFB775
id: REQ-syntax-radix-integer
type: req
semantic_clauses:
  - A radix integer such as `16'FF` must parse as one `integer` node.
---
A radix integer such as `16'FF` must parse as one `integer` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-2A03F61D571A151C, which mixed seven kinds of literal, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> strings, back-quoted strings, `0'c` character codes, radix integers (`16'FF`), digit groups (`1 000 000`), rationals (`1r3`) and special floats (`1.0Inf`)

Source: tree-sitter-swi-prolog README - README.md#L12

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
