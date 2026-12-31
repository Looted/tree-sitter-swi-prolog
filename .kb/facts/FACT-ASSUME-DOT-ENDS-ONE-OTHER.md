---
title: 'Assumed by the rejection check: one other character ends the clause'
status: active
fact_kind: property_value
subject_key: lexical.clause_terminator
property_key: other_characters_ending_clause_count
operator: eq
value_type: int
value_int: 1
origin:
  kind: agent
  recorded_at: '2026-11-02T15:40:08.033Z'
id: FACT-ASSUME-DOT-ENDS-ONE-OTHER
type: fact
---
A counterfactual value, not a property of the grammar. The rejection scenario SCEN-lexical-dot-in-term-ends assumes a broken parser in which one character that is neither layout nor `%` ends the clause after a `.`, and checks that TEST-lexical-dot-in-term then fails and names that character. The real value is 0 (FACT-PROP-A82A5583C14F16AC).