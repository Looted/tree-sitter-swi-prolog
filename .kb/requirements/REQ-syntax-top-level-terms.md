---
title: Top-level terms are clauses, directives or queries
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:43:02.860Z'
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l16
rationale: 'So tools can read clauses: the README says "Clauses are structured for tools" (README.md#L16).'
semantic_text: Every top-level term must be a `clause`, a `directive` or a `query` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 24a813ae19ad4089f6b26d8ef975ba8fc3a3cb2d00383901bba109abffa35675
semantic_inventory:
  - claim_key: CLAIM-9A062D1E05238E80
    claim_text: Every top-level term must be a `clause`, a `directive` or a `query` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 72
logic_claims:
  - CLAIM-9A062D1E05238E80
id: REQ-syntax-top-level-terms
type: req
semantic_clauses:
  - Every top-level term must be a `clause`, a `directive` or a `query` node.
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
text_ref: readme:README.md#L16
---
Every top-level term must be a `clause`, a `directive` or a `query` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-EF2C5E65EAED7FE7, which mixed which top-level node types exist and which fields a clause has, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> Clauses are structured for tools: every top-level term is a `clause` (with `head`, `neck` and `body` fields), a `directive` or a `query`.

Source: tree-sitter-swi-prolog README - README.md#L16

## Context

So tools can read clauses: the README says "Clauses are structured for tools" (README.md#L16).
