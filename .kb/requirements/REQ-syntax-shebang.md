---
title: 'A leading #! line parses as a shebang node'
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:48:52.544Z'
text_ref: readme:README.md#L13
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l13
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: A `#!` line at the start of the file must parse as a `shebang` node.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 04f06699d49bdd51a077e28377ab18b746a5ceebff744b6a182617018a0e3877
semantic_inventory:
  - claim_key: CLAIM-BC0FC4A1CC4A1354
    claim_text: A `#!` line at the start of the file must parse as a `shebang` node
    role: normative
    status: modeled
    span:
      start: 0
      end: 67
logic_claims:
  - CLAIM-BC0FC4A1CC4A1354
id: REQ-syntax-shebang
type: req
semantic_clauses:
  - A `#!` line at the start of the file must parse as a `shebang` node.
---
A `#!` line at the start of the file must parse as a `shebang` node.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-C460B818EDA9A21D, which mixed Unicode names, multi-line quotes, two kinds of comment and the #! line, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> Unicode atoms and variables, multi-line quoted text, `%` and `/* */` comments, and a leading `#!` line

Source: tree-sitter-swi-prolog README - README.md#L13

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
