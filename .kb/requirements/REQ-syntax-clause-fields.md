---
title: A clause has a head; a rule also a neck and body
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:43:11.584Z'
text_ref: readme:README.md#L16
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l16
rationale: 'So tools can read clauses: the README says "Clauses are structured for tools" (README.md#L16).'
semantic_text: A clause must have a `head` field; a rule must also have `neck` and `body` fields, and a fact has neither.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 4d46d59e883e58857489cb6d1601f3cf38518e3becce6110729bf4a9e9e457e1
semantic_inventory:
  - claim_key: CLAIM-5D5018E42881624F
    claim_text: A clause must have a `head` field; a rule must also have `neck` and `body` fields, and a fact has neither
    role: normative
    status: modeled
    span:
      start: 0
      end: 105
logic_claims:
  - CLAIM-5D5018E42881624F
id: REQ-syntax-clause-fields
type: req
semantic_clauses:
  - A clause must have a `head` field; a rule must also have `neck` and `body` fields, and a fact has neither.
---
A clause must have a `head` field; a rule must also have `neck` and `body` fields, and a fact has neither.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-EF2C5E65EAED7FE7, which mixed which top-level node types exist and which fields a clause has, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> Clauses are structured for tools: every top-level term is a `clause` (with `head`, `neck` and `body` fields), a `directive` or a `query`.

Source: tree-sitter-swi-prolog README - README.md#L16

## Context

So tools can read clauses: the README says "Clauses are structured for tools" (README.md#L16).
