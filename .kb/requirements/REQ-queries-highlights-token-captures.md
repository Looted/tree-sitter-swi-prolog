---
title: highlights.scm must capture every token type
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:31:28.338Z'
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l44
rationale: So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: 'queries/highlights.scm must give a highlight capture to every token type: atom, back_quoted_string, char_code, comment, end, float, integer, operator, rational, shebang, string and variable.'
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 5314fc88da17752664a336a9418858d790fbff7c93d164aa23eaf000a7b4d26e
semantic_inventory:
  - claim_key: CLAIM-DEB5D69FD84767AB
    claim_text: 'queries/highlights.scm must give a highlight capture to every token type: atom, back_quoted_string, char_code, comment, end, float, integer, operator, rational, shebang, string and variable'
    role: normative
    status: modeled
    span:
      start: 0
      end: 189
logic_claims:
  - CLAIM-DEB5D69FD84767AB
id: REQ-queries-highlights-token-captures
type: req
semantic_clauses:
  - 'queries/highlights.scm must give a highlight capture to every token type: atom, back_quoted_string, char_code, comment, end, float, integer, operator, rational, shebang, string and variable.'
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
text_ref: readme:README.md#L44
---
queries/highlights.scm must give a highlight capture to every token type: atom, back_quoted_string, char_code, comment, end, float, integer, operator, rational, shebang, string and variable.

## Why this changed

Supersedes REQ-AUTO-0BCBA82BF5EB995A ("queries/highlights.scm must provide syntax highlighting"), which named no condition or outcome. Piotr approved stating it exactly on 2026-12-31; its proof already checked these twelve token types.

## Source

> `queries/highlights.scm`: syntax highlighting

Source: tree-sitter-swi-prolog README - README.md#L44

## Context

So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
