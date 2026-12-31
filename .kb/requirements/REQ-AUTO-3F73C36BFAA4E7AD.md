---
title: An unknown infix operator between two operands must be read as an infix operator at priority 700, so the clause still parses.
status: open
text_ref: readme:README.md#L36
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l35
  - lane:strict
semantic_text: An unknown infix operator between two operands must be read as an infix operator at priority 700, so the clause still parses.
logic_claims:
  - CLAIM-DB70804A1AF3917A
semantic_clauses:
  - An unknown infix operator between two operands must be read as an infix operator at priority 700, so the clause still parses.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 0a376ae40e22054fe16e163a23bd580e1ff312097c034e955436a27496f7b797
semantic_inventory:
  - claim_key: CLAIM-DB70804A1AF3917A
    claim_text: An unknown infix operator between two operands must be read as an infix operator at priority 700, so the clause still parses
    role: normative
    status: modeled
    span:
      start: 0
      end: 124
origin:
  kind: import
  ref: readme:README.md#L35
  recorded_at: '2026-10-30T19:53:05.275Z'
firmness: firm
required_evidence: asserted
id: REQ-AUTO-3F73C36BFAA4E7AD
type: req
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md); item 11, reasons'
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
---
An unknown infix operator between two operands must be read as an infix operator at priority 700, so the clause still parses.

## Source

> an unknown infix operator between two operands, symbolic or alphanumeric (for example `X ===> Y` or `X cis Y`), is read as an infix operator at priority 700, so the clause still parses, with the grouping that priority gives

Source: tree-sitter-swi-prolog README - README.md#L36

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
