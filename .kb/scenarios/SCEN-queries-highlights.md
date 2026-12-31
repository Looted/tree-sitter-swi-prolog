---
title: highlights.scm gives every token type a highlight capture
status: active
origin:
  kind: agent
  recorded_at: '2026-10-30T23:32:33.493Z'
id: SCEN-queries-highlights
type: scenario
---
Given a module with comments, strings, numbers and variables, when queries/highlights.scm runs on it, then it captures the comment as `@comment`, the string as `@string`, the number as `@number` and every variable as `@variable`; and given a source that contains every token type of the generated parser (atom, back_quoted_string, char_code, comment, end, float, integer, operator, rational, shebang, string and variable), every one of them is captured by some highlight.

The token types are TOKEN_TYPES in grammar/node-types.js, read from src/node-types.json.