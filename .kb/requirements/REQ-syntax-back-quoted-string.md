---
title: A back-quoted string parses as one node
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:46:55.345Z'
text_ref: readme:README.md#L12
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l12
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: A back-quoted string must parse as one `back_quoted_string` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: fee5119abb5224b206ecf2a340f6e5d0c93b2ac7ac99ba43727db947701b4290
semantic_inventory:
  - claim_key: CLAIM-0F0CBF7A77F10443
    claim_text: A back-quoted string must parse as one `back_quoted_string` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 64
logic_claims:
  - CLAIM-0F0CBF7A77F10443
id: REQ-syntax-back-quoted-string
type: req
semantic_clauses:
  - A back-quoted string must parse as one `back_quoted_string` node.
---
A back-quoted string must parse as one `back_quoted_string` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-2A03F61D571A151C, which mixed seven kinds of literal, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> strings, back-quoted strings, `0'c` character codes, radix integers (`16'FF`), digit groups (`1 000 000`), rationals (`1r3`) and special floats (`1.0Inf`)

Source: tree-sitter-swi-prolog README - README.md#L12

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
