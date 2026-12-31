---
title: 'library(wasm) #Value and Expr[Index] parse'
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:50:57.808Z'
text_ref: readme:README.md#L10
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l10
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: The parser must parse library(wasm)'s `#Value` as prefix `#`, and `Expr[Index]` as an `index_term` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: b8cfa4f625d7eb841e63cc14d2e2d5f31cb658dac9415bd70387b55547e9b756
semantic_inventory:
  - claim_key: CLAIM-504E3A8F40D19457
    claim_text: The parser must parse library(wasm)'s `#Value` as prefix `#`, and `Expr[Index]` as an `index_term` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 103
logic_claims:
  - CLAIM-504E3A8F40D19457
id: REQ-syntax-wasm-forms
type: req
semantic_clauses:
  - The parser must parse library(wasm)'s `#Value` as prefix `#`, and `Expr[Index]` as an `index_term` node.
---
The parser must parse library(wasm)'s `#Value` as prefix `#`, and `Expr[Index]` as an `index_term` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-CB9109F985E0A1B9, which mixed four libraries and four declarations, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> operators from common libraries: `library(clpfd)` (`#=`, `in`, `..`, ...), `library(chr)` (`<=>`, `==>`, `\`), `library(semweb/rdf_db)` (`^^`), `library(wasm)` (`#Value`, `Expr[Index]`) and the `rdf_meta`, `persistent`, `record` and `html_meta` declarations

Source: tree-sitter-swi-prolog README - README.md#L10

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
