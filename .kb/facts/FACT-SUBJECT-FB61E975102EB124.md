---
title: Lexical syntax
status: active
text_ref: readme:README.md#L13
tags:
  - strict-modeling
  - confidence:0.90
  - confidence-band:high
  - provenance:readme-readme-md-l13
  - lane:strict
  - fact:subject
fact_kind: subject
subject_key: syntax.lexical
canonical_key: syntax.lexical
claim_key: CLAIM-3A543BE7F509CFD2
claim_text: 'The parser must support Unicode atoms and variables, multi-line quoted text, % and /* */ comments, and a leading #! line.'
origin:
  kind: agent
  recorded_at: '2026-10-30T19:53:04.636Z'
id: FACT-SUBJECT-FB61E975102EB124
type: fact
---
The lexical layer of the grammar (`grammar/lexical.js`): Unicode atoms and variables, multi-line quoted text, `%` line comments and `/* */` block comments, and a leading `#!` script line. The clause terminator `.`, lexed by `src/scanner.c`, is the separate subject `lexical.clause_terminator`.