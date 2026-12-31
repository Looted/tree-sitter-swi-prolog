---
title: library(wasm) syntax
status: active
fact_kind: subject
subject_key: syntax.library_wasm
canonical_key: syntax.library_wasm
text_ref: readme:README.md#L10
origin:
  kind: agent
  recorded_at: '2026-12-31T20:37:02.703Z'
id: FACT-SUBJECT-syntax-library-wasm
type: fact
---
The two syntax forms of SWI-Prolog's library(wasm) that the README names: `#Value`, the prefix operator `#` applied to a value, and `Expr[Index]`, an `index_term` node. `#` is in the operator table (`operators.table`); `Expr[Index]` is a grammar rule, not an operator.