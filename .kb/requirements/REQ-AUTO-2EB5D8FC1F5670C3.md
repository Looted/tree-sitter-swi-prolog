---
title: The parser must be buildable to WebAssembly and loadable with web-tree-sitter.
status: open
text_ref: readme:README.md#L56
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l55
  - lane:strict
semantic_text: The parser must be buildable to WebAssembly and loadable with web-tree-sitter.
logic_claims:
  - CLAIM-2346716B42273929
semantic_clauses:
  - The parser must be buildable to WebAssembly and loadable with web-tree-sitter.
semantic_inventory_version: kibi.semantic-inventory.v1
semantic_source_field: semantic_text
semantic_source_hash: 9c01fe7f9602ce587f13318798145049d646ef7f9428a7ba91101ea30e516e6c
semantic_inventory:
  - claim_key: CLAIM-2346716B42273929
    claim_text: The parser must be buildable to WebAssembly and loadable with web-tree-sitter
    role: normative
    status: modeled
    span:
      start: 0
      end: 77
origin:
  kind: import
  ref: readme:README.md#L55
  recorded_at: '2026-10-30T19:53:06.545Z'
firmness: firm
required_evidence: asserted
id: REQ-AUTO-2EB5D8FC1F5670C3
type: req
approval_ref: 'Piotr, project thread 2026-12-31: "Approved" (approving the drafted firm-rule changes in kibi-quality/tree-sitter-swi-prolog-firm-rule-draft.md); item 11, reasons'
rationale: 'So the parser can run in the browser or other WebAssembly hosts: the README says "For the browser or other WebAssembly hosts, build the parser with npx tree-sitter build --wasm" (README.md#L50).'
---
The parser must be buildable to WebAssembly and loadable with web-tree-sitter.

## Source

> and load `tree-sitter-swi_prolog.wasm` with [`web-tree-sitter`](https://www.npmjs.com/package/web-tree-sitter).

Source: tree-sitter-swi-prolog README - README.md#L56

## Context

So the parser can run in the browser or other WebAssembly hosts: the README says "For the browser or other WebAssembly hosts, build the parser with npx tree-sitter build --wasm" (README.md#L50).
