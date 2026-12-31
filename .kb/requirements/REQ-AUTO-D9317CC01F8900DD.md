---
title: A pull request with a user-visible change must add a changeset.
status: open
text_ref: readme:README.md#L77
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l73
  - lane:strict
semantic_text: A pull request with a user-visible change must add a changeset.
logic_claims:
  - CLAIM-6C373613BEB8EB55
semantic_clauses:
  - A pull request with a user-visible change must add a changeset.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: fc38b9b594e4aadd55932595fcce8567fbb1114ac082b1a9d6e488322c3eb0fe
semantic_inventory:
  - claim_key: CLAIM-6C373613BEB8EB55
    claim_text: A pull request with a user-visible change must add a changeset
    role: normative
    status: modeled
    span:
      start: 0
      end: 62
origin:
  kind: import
  ref: readme:README.md#L73
  recorded_at: '2026-10-30T19:53:06.921Z'
firmness: firm
required_evidence: asserted
id: REQ-AUTO-D9317CC01F8900DD
type: req
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md); item 11, reasons'
rationale: So releases are reproducible and the changelog is complete (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
---
A pull request with a user-visible change must add a changeset.

## Source

> 1. A pull request with a user-visible change adds a changeset: run `npx changeset`, pick the bump and describe the change for users.

Source: tree-sitter-swi-prolog README - README.md#L77

## Context

So releases are reproducible and the changelog is complete (reason proposed in the 2026-12-31 cleanup draft and approved by Piotr).
