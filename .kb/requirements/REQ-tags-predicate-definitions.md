---
title: tags.scm tags clause heads as definitions
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:44:48.354Z'
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l45
rationale: So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: queries/tags.scm must tag every clause head as `definition.function`, with `@name` the predicate name, including module-qualified heads (`M:Head`) and single-sided-unification heads with guards (`Head, Guard => Body`).
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 6c25f84d4071b3faca486a20e9db19206cd80c3926da3d94c488f4fcdbd2e2fa
semantic_inventory:
  - claim_key: CLAIM-8729C79E75AF4D44
    claim_text: queries/tags.scm must tag every clause head as `definition.function`, with `@name` the predicate name, including module-qualified heads (`M:Head`) and single-sided-unification heads with guards (`Head, Guard => Body`)
    role: normative
    status: modeled
    span:
      start: 0
      end: 217
logic_claims:
  - CLAIM-8729C79E75AF4D44
id: REQ-tags-predicate-definitions
type: req
semantic_clauses:
  - queries/tags.scm must tag every clause head as `definition.function`, with `@name` the predicate name, including module-qualified heads (`M:Head`) and single-sided-unification heads with guards (`Head, Guard => Body`).
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
text_ref: readme:README.md#L45
---
queries/tags.scm must tag every clause head as `definition.function`, with `@name` the predicate name, including module-qualified heads (`M:Head`) and single-sided-unification heads with guards (`Head, Guard => Body`).

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-B3E92EA9ED11C179, which mixed three kinds of tag and two forms of clause head, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> `queries/tags.scm`: predicate definitions (clause heads, including module-qualified heads and single-sided-unification heads with guards), module declarations, and calls. `@name` is the predicate name without arity; count the head's arguments for the arity, and add two for DCG rules (neck `-->`)

Source: tree-sitter-swi-prolog README - README.md#L45

## Context

So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
