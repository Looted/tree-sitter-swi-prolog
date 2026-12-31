---
title: tags.scm tags module declarations
status: open
firmness: firm
required_evidence: asserted
origin:
  kind: human
  ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md)'
  recorded_at: '2026-12-31T20:44:56.089Z'
text_ref: readme:README.md#L45
tags:
  - strict-modeling
  - lane:strict
  - provenance:readme-readme-md-l45
rationale: So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
semantic_text: queries/tags.scm must tag the module that `:- module(Name, Exports)` declares as `definition.module`, with `@name` the module name.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 354725eb33d2f19d7af712b571610435629485afbde7ce8576504acfc4fcd4f5
semantic_inventory:
  - claim_key: CLAIM-00388A325968D677
    claim_text: queries/tags.scm must tag the module that `:- module(Name, Exports)` declares as `definition.module`, with `@name` the module name
    role: normative
    status: modeled
    span:
      start: 0
      end: 130
logic_claims:
  - CLAIM-00388A325968D677
id: REQ-tags-module-declarations
type: req
semantic_clauses:
  - queries/tags.scm must tag the module that `:- module(Name, Exports)` declares as `definition.module`, with `@name` the module name.
---
queries/tags.scm must tag the module that `:- module(Name, Exports)` declares as `definition.module`, with `@name` the module name.

## Why this changed

Piotr approved on 2026-12-31 splitting REQ-AUTO-B3E92EA9ED11C179, which mixed three kinds of tag and two forms of clause head, into one rule per behaviour with the README's wording; this rule is one of them.

## Source

> `queries/tags.scm`: predicate definitions (clause heads, including module-qualified heads and single-sided-unification heads with guards), module declarations, and calls. `@name` is the predicate name without arity; count the head's arguments for the arity, and add two for DCG rules (neck `-->`)

Source: tree-sitter-swi-prolog README - README.md#L45

## Context

So editors get highlighting, navigation and variable scopes (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
