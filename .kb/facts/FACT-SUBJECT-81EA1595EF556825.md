---
title: Release Tags And Releases
status: active
text_ref: readme:README.md#L81
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l77
  - lane:strict
  - fact:subject
fact_kind: subject
subject_key: release.tags_and_releases
canonical_key: release.tags_and_releases
claim_key: CLAIM-A0DECA35DDBFF380
claim_text: Tags and releases must not be created by hand.
origin:
  kind: agent
  recorded_at: '2026-10-30T19:53:06.982Z'
id: FACT-SUBJECT-81EA1595EF556825
type: fact
---
Git tags and GitHub releases made by hand. Subject of the closed requirement REQ-AUTO-53A457EEBD3E6B24 ("Tags and releases must not be created by hand"), which the repository cannot prove: only a GitHub tag ruleset stops a person. It was replaced on 2026-11-02 by REQ-AUTO-65EF0234A0D677D8, whose subject is `release.github` (the Release workflow creates the tag and release).