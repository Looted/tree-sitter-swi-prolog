---
title: Declaration prefixes parse as prefix operators
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:49:45.695Z'
text_ref: readme:README.md#L9
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l9
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: The parser must parse `dynamic`, `discontiguous`, `meta_predicate`, `multifile` and `table` as prefix operators.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: c58308c2d7dafcd62a6a62cd6fd170d9a7eb764687db4738f090f8dd007ec73c
semantic_inventory:
  - claim_key: CLAIM-F4B3B67747609357
    claim_text: The parser must parse `dynamic`, `discontiguous`, `meta_predicate`, `multifile` and `table` as prefix operators
    role: normative
    status: modeled
    span:
      start: 0
      end: 111
logic_claims:
  - CLAIM-F4B3B67747609357
id: REQ-operators-declaration-prefixes
type: req
semantic_clauses:
  - The parser must parse `dynamic`, `discontiguous`, `meta_predicate`, `multifile` and `table` as prefix operators.
---
The parser must parse `dynamic`, `discontiguous`, `meta_predicate`, `multifile` and `table` as prefix operators.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-8BC043C7CC9A9876, which mixed the default infix operators and the declaration prefixes, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> the default SWI-Prolog operator table, including `:` module qualification, `=>` single-sided unification, `=@=`, `>:<`, `:<`, `as`, `$`, and declaration prefixes such as `dynamic`, `discontiguous`, `meta_predicate`, `multifile` and `table`

Source: tree-sitter-swi-prolog README - README.md#L9

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
