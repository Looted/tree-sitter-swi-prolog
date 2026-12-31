---
title: library(chr) operators parse as operators
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:50:40.635Z'
text_ref: readme:README.md#L10
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l10
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: The parser must parse the library(chr) operators `<=>`, `==>` and `\` as operators.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 5805e8f2044f5a7f604a5e5d5612d607848e5df087c104244a4e98997703f4d6
semantic_inventory:
  - claim_key: CLAIM-9D257C973A62A5F1
    claim_text: The parser must parse the library(chr) operators `<=>`, `==>` and `\` as operators
    role: normative
    status: modeled
    span:
      start: 0
      end: 82
logic_claims:
  - CLAIM-9D257C973A62A5F1
id: REQ-operators-chr
type: req
semantic_clauses:
  - The parser must parse the library(chr) operators `<=>`, `==>` and `\` as operators.
---
The parser must parse the library(chr) operators `<=>`, `==>` and `\` as operators.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-CB9109F985E0A1B9, which mixed four libraries and four declarations, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> operators from common libraries: `library(clpfd)` (`#=`, `in`, `..`, ...), `library(chr)` (`<=>`, `==>`, `\`), `library(semweb/rdf_db)` (`^^`), `library(wasm)` (`#Value`, `Expr[Index]`) and the `rdf_meta`, `persistent`, `record` and `html_meta` declarations

Source: tree-sitter-swi-prolog README - README.md#L10

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
