---
title: Line and block comments parse as comment nodes
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:48:48.525Z'
text_ref: readme:README.md#L13
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l13
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: A `%` line comment and a `/* */` block comment must each parse as a `comment` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 0a1fa7cb371410b90582d89180df7bd1b47c34af60e6c2ef41f8245834ccc894
semantic_inventory:
  - claim_key: CLAIM-8D148BF16745B66F
    claim_text: A `%` line comment and a `/* */` block comment must each parse as a `comment` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 82
logic_claims:
  - CLAIM-8D148BF16745B66F
id: REQ-syntax-comments
type: req
semantic_clauses:
  - A `%` line comment and a `/* */` block comment must each parse as a `comment` node.
---
A `%` line comment and a `/* */` block comment must each parse as a `comment` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-C460B818EDA9A21D, which mixed Unicode names, multi-line quotes, two kinds of comment and the #! line, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> Unicode atoms and variables, multi-line quoted text, `%` and `/* */` comments, and a leading `#!` line

Source: tree-sitter-swi-prolog README - README.md#L13

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
