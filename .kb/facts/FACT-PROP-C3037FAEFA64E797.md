---
title: Recovers At Next Clause includes postfix, prefix
status: active
text_ref: mcp://kibi/model-requirement
tags:
  - strict-modeling
  - confidence:0.95
  - confidence-band:high
  - provenance:mcp-kibi-model-requirement
  - lane:strict
  - fact:property_value
fact_kind: property_value
subject_key: operators.unknown_prefix_postfix
property_key: recovers_at_next_clause
canonical_key: mcp-kibi-model-requirement:operators.unknown_prefix_postfix:recovers_at_next_clause:includes:postfix_prefix
operator: includes
value_type: set
value_set:
  - postfix
  - prefix
claim_key: CLAIM-C2251A9A6A024B74
claim_text: After such an ERROR, that clause must still end at its own `.`, and the next clause must parse without errors.
origin:
  kind: agent
  recorded_at: '2026-12-31T20:41:43.781Z'
id: FACT-PROP-C3037FAEFA64E797
type: fact
distinct_from:
  - operators.unknown_prefix_postfix.error_stays_in_clause
---
Where parsing goes on after the error (`recovers_at_next_clause`: the clause still ends at its own `.` and the next clause parses). It is a different quantity from `error_stays_in_clause`, which says where the ERROR node is. Both hold for the same operator positions, prefix and postfix, because the grammar handles them the same way.