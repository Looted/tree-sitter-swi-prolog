---
title: tags.scm tags calls
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:45:02.630Z'
text_ref: readme:README.md#L45
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l45
rationale: So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: queries/tags.scm must tag each call in a clause body as `reference.call`, with `@name` the predicate name.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: b574436f73e9d271c4f22ba0f1ce774dfa06fefe6b3b730e612f7f9aee7fbe72
semantic_inventory:
  - claim_key: CLAIM-FEBE057C326CAF28
    claim_text: queries/tags.scm must tag each call in a clause body as `reference.call`, with `@name` the predicate name
    role: normative
    status: modeled
    span:
      start: 0
      end: 105
logic_claims:
  - CLAIM-FEBE057C326CAF28
id: REQ-tags-calls
type: req
semantic_clauses:
  - queries/tags.scm must tag each call in a clause body as `reference.call`, with `@name` the predicate name.
---
queries/tags.scm must tag each call in a clause body as `reference.call`, with `@name` the predicate name.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-B3E92EA9ED11C179, which mixed three kinds of tag and two forms of clause head, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> `queries/tags.scm`: predicate definitions (clause heads, including module-qualified heads and single-sided-unification heads with guards), module declarations, and calls. `@name` is the predicate name without arity; count the head's arguments for the arity, and add two for DCG rules (neck `-->`)

Source: tree-sitter-swi-prolog README - README.md#L45

## Context

So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
