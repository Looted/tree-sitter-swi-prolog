---
title: Operators Parser
status: active
text_ref: readme:README.md#L10
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l10
  - lane:strict
  - fact:subject
  - provenance:readme-readme-md-l9
fact_kind: subject
subject_key: operators.parser
canonical_key: operators.parser
claim_key: CLAIM-9A45385A4FD82753
claim_text: The parser must support operators from library(clpfd), library(chr), library(semweb/rdf_db) and library(wasm), and the rdf_meta, persistent, record and html_meta declarations.
origin:
  kind: agent
  recorded_at: '2026-10-30T19:53:03.970Z'
id: FACT-SUBJECT-C75DF47D46F826BC
type: fact
---
The operators the parser reads from its fixed operator table (`grammar/operators.js`): the default SWI-Prolog operators and the ones from common libraries (clpfd, chr, semweb/rdf_db, wasm) and declarations (rdf_meta, persistent, record, html_meta). Operators a program declares with `op/3` are not in the table; they are the subjects `operators.unknown_infix` and `operators.unknown_prefix_postfix`.