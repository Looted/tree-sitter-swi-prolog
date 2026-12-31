---
title: A fact has a head; a rule has head, neck and body
status: active
origin:
  kind: agent
  recorded_at: '2026-12-31T20:37:04.563Z'
id: SCEN-syntax-clause-fields
type: scenario
---
Given a fact, and rules with each neck (`:-`, `-->` and `=>`), when each is parsed, then the fact is a `clause` with a `head` field and no `neck` or `body` field, and each rule is a `clause` with `head`, `neck` and `body` fields and the neck it was written with.