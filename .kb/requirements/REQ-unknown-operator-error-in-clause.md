---
title: An unknown operator's error stays in its clause
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:40:30.320Z'
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l37
rationale: So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: An unknown prefix or postfix operator must produce an ERROR node inside the clause that uses it, and in no other clause.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 60ad91ae80589a84af780d8f3cc515951a907e1afa20bc84298f7e1b6269d488
semantic_inventory:
  - claim_key: CLAIM-DDE7F2C57D41733A
    claim_text: An unknown prefix or postfix operator must produce an ERROR node inside the clause that uses it, and in no other clause
    role: normative
    status: modeled
    span:
      start: 0
      end: 119
logic_claims:
  - CLAIM-DDE7F2C57D41733A
id: REQ-unknown-operator-error-in-clause
type: req
semantic_clauses:
  - An unknown prefix or postfix operator must produce an ERROR node inside the clause that uses it, and in no other clause.
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
text_ref: readme:README.md#L37
---
An unknown prefix or postfix operator must produce an ERROR node inside the clause that uses it, and in no other clause.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-575A7DACDE738B4E, which mixed two outcomes, where the error is and where parsing recovers, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> unknown prefix and postfix operators produce an `ERROR` node for that term only; the parser recovers at the next clause

Source: tree-sitter-swi-prolog README - README.md#L37

## Context

So real SWI-Prolog code parses (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
