---
title: Digit groups parse as one integer node
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:47:07.883Z'
text_ref: readme:README.md#L12
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l12
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: An integer with digit groups such as `1 000 000` must parse as one `integer` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: c135328a11b09fa1c2ddbbd35c3bf8eff02d3a28e31257de999c049e4d8e6bc8
semantic_inventory:
  - claim_key: CLAIM-AEDF558EE7E95F28
    claim_text: An integer with digit groups such as `1 000 000` must parse as one `integer` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 81
logic_claims:
  - CLAIM-AEDF558EE7E95F28
id: REQ-syntax-digit-groups
type: req
semantic_clauses:
  - An integer with digit groups such as `1 000 000` must parse as one `integer` node.
---
An integer with digit groups such as `1 000 000` must parse as one `integer` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-2A03F61D571A151C, which mixed seven kinds of literal, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> strings, back-quoted strings, `0'c` character codes, radix integers (`16'FF`), digit groups (`1 000 000`), rationals (`1r3`) and special floats (`1.0Inf`)

Source: tree-sitter-swi-prolog README - README.md#L12

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
