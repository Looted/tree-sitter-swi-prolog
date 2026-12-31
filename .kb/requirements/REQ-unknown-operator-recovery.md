---
title: Parsing recovers at the clause after an unknown operator
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:40:39.879Z'
text_ref: readme:README.md#L37
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l37
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: After such an ERROR, that clause must still end at its own `.`, and the next clause must parse without errors.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: cd08fe253c4626c24af484944875020d4a21cc2fdba2b99522861ea528ae2cf8
semantic_inventory:
  - claim_key: CLAIM-C2251A9A6A024B74
    claim_text: After such an ERROR, that clause must still end at its own `.`, and the next clause must parse without errors
    role: normative
    status: modeled
    span:
      start: 0
      end: 109
logic_claims:
  - CLAIM-C2251A9A6A024B74
id: REQ-unknown-operator-recovery
type: req
semantic_clauses:
  - After such an ERROR, that clause must still end at its own `.`, and the next clause must parse without errors.
---
After such an ERROR, that clause must still end at its own `.`, and the next clause must parse without errors.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-575A7DACDE738B4E, which mixed two outcomes, where the error is and where parsing recovers, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> unknown prefix and postfix operators produce an `ERROR` node for that term only; the parser recovers at the next clause

Source: tree-sitter-swi-prolog README - README.md#L37

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
