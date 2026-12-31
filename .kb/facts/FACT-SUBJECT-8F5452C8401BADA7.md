---
title: CI corpus gate
status: active
text_ref: readme:README.md#L30
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l29
  - lane:strict
  - fact:subject
fact_kind: subject
subject_key: ci.corpus_gate
canonical_key: ci.corpus_gate
claim_key: CLAIM-AA6721CEB10806BB
claim_text: CI must fail if fewer than 99.5% of top-level terms in SWI-Prolog's own boot/ and library/ sources parse without errors.
origin:
  kind: agent
  recorded_at: '2026-10-30T19:53:04.994Z'
id: FACT-SUBJECT-8F5452C8401BADA7
type: fact
---

The corpus gate in CI: `scripts/check-corpus.mjs` parses SWI-Prolog's own `boot/` and `library/` sources and fails the build (`--min 0.995`) when the share of top-level terms parsed without errors is below 99.5%.
