---
title: The rdf_db operator ^^ parses as an operator
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:50:50.093Z'
text_ref: readme:README.md#L10
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l10
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: The parser must parse the library(semweb/rdf_db) operator `^^` as an operator.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 5d9bb769c87dd2c933523cc2d8acbfcd0d239f82a9d7efa7adca285dd3d805be
semantic_inventory:
  - claim_key: CLAIM-3A015A5B8BC45956
    claim_text: The parser must parse the library(semweb/rdf_db) operator `^^` as an operator
    role: normative
    status: modeled
    span:
      start: 0
      end: 77
logic_claims:
  - CLAIM-3A015A5B8BC45956
id: REQ-operators-rdf-db
type: req
semantic_clauses:
  - The parser must parse the library(semweb/rdf_db) operator `^^` as an operator.
---
The parser must parse the library(semweb/rdf_db) operator `^^` as an operator.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-CB9109F985E0A1B9, which mixed four libraries and four declarations, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> operators from common libraries: `library(clpfd)` (`#=`, `in`, `..`, ...), `library(chr)` (`<=>`, `==>`, `\`), `library(semweb/rdf_db)` (`^^`), `library(wasm)` (`#Value`, `Expr[Index]`) and the `rdf_meta`, `persistent`, `record` and `html_meta` declarations

Source: tree-sitter-swi-prolog README - README.md#L10

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
