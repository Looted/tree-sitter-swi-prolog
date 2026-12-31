---
title: Quoted text may span several lines
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:48:44.437Z'
text_ref: readme:README.md#L13
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l13
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: Quoted text may span several lines.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: bbe03b2034b79a2e2e15772ddb9409c3449d8070ed789e5cecab8c899b63297a
semantic_inventory:
  - claim_key: CLAIM-F0ABE2285C580D61
    claim_text: Quoted text may span several lines
    role: descriptive
    status: modeled
    span:
      start: 0
      end: 34
logic_claims:
  - CLAIM-F0ABE2285C580D61
id: REQ-syntax-multi-line-quotes
type: req
semantic_clauses:
  - Quoted text may span several lines.
---
Quoted text may span several lines.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-C460B818EDA9A21D, which mixed Unicode names, multi-line quotes, two kinds of comment and the #! line, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> Unicode atoms and variables, multi-line quoted text, `%` and `/* */` comments, and a leading `#!` line

Source: tree-sitter-swi-prolog README - README.md#L13

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
