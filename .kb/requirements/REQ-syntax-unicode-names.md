---
title: Unicode atoms and variables keep their text
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:48:34.567Z'
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l13
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: Atoms and variables may contain Unicode letters, and keep their exact text.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 36c7019e0d93fbdf01e23e604c2d40cc1599026432a1d87ff9d02f0a06f40bfc
semantic_inventory:
  - claim_key: CLAIM-059852D8466742B7
    claim_text: Atoms and variables may contain Unicode letters, and keep their exact text
    role: descriptive
    status: modeled
    span:
      start: 0
      end: 74
logic_claims:
  - CLAIM-059852D8466742B7
id: REQ-syntax-unicode-names
type: req
semantic_clauses:
  - Atoms and variables may contain Unicode letters, and keep their exact text.
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
text_ref: readme:README.md#L13
---
Atoms and variables may contain Unicode letters, and keep their exact text.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-C460B818EDA9A21D, which mixed Unicode names, multi-line quotes, two kinds of comment and the #! line, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> Unicode atoms and variables, multi-line quoted text, `%` and `/* */` comments, and a leading `#!` line

Source: tree-sitter-swi-prolog README - README.md#L13

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
