---
title: Default SWI-Prolog operators parse as operators
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:49:35.052Z'
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l9
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: The parser must parse `:`, `=>`, `=@=`, `>:<`, `:<`, `as` and `$` as operators, with their SWI-Prolog default priority and type.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: ac545041f5883b556cd46e5621c52ee3badd1a0706fc2516a7f59f3c071be63b
semantic_inventory:
  - claim_key: CLAIM-5BEF555958EE9DA9
    claim_text: The parser must parse `:`, `=>`, `=@=`, `>:<`, `:<`, `as` and `$` as operators, with their SWI-Prolog default priority and type
    role: normative
    status: modeled
    span:
      start: 0
      end: 127
logic_claims:
  - CLAIM-5BEF555958EE9DA9
id: REQ-operators-default-infix
type: req
semantic_clauses:
  - The parser must parse `:`, `=>`, `=@=`, `>:<`, `:<`, `as` and `$` as operators, with their SWI-Prolog default priority and type.
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
text_ref: readme:README.md#L9
---
The parser must parse `:`, `=>`, `=@=`, `>:<`, `:<`, `as` and `$` as operators, with their SWI-Prolog default priority and type.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-8BC043C7CC9A9876, which mixed the default infix operators and the declaration prefixes, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> the default SWI-Prolog operator table, including `:` module qualification, `=>` single-sided unification, `=@=`, `>:<`, `:<`, `as`, `$`, and declaration prefixes such as `dynamic`, `discontiguous`, `meta_predicate`, `multifile` and `table`

Source: tree-sitter-swi-prolog README - README.md#L9

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
