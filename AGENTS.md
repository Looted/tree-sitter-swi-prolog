# Agent notes

This repository is the SWI-Prolog grammar for tree-sitter. Its requirements live in a [Kibi](https://github.com/Looted/kibi) knowledge base under `.kb/`.

- Kibi runs as the project-local `kibi-mcp` server (configured in `.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json`, `.codex/config.toml` and `opencode.json`). Without MCP, use the CLI JSON routes, for example `printf '%s\n' '{}' | npx kibi status --input -`.
- Before changing grammar behaviour, ask the knowledge base which requirements govern it (`kb_search`), and keep them true or supersede them with the owner's agreement.
- After editing `grammar.js` or `grammar/operators.js`, run `npx tree-sitter generate`, `npx tree-sitter test`, and `node scripts/check-corpus.mjs <dirs>` on real Prolog sources.
- Requirements are proved by the tests in `test/proof/` (run per test from `test/proof/steps.json`). After a behaviour change, rebuild the native binding (`npx node-gyp rebuild`) and run `npx kibi prove --all`; CI reruns it before publishing the requirement-health report. Most proofs are certificates Kibi re-checks over domains read from the code: node types from `src/node-types.json` (`grammar/node-types.js`), tag kinds from `queries/tags.scm` (`queries/tags.js`) and the operator tables, so a grammar or query change that adds a node type or tag kind needs its proof updated too.
- Every user-visible change adds a changeset (`npx changeset`, or a file in `.changeset/`). Don't edit versions or `CHANGELOG.md` by hand: the Release workflow's Version packages pull request applies the changesets, and merging it releases (see the README's Releasing section). Never create release tags by hand.
- The unit tests in `test/unit/` cover all of the project's own code (grammar.js, grammar/, queries/, src/scanner.c, scripts/); CI runs `npm run coverage` and fails below 100%. New code gets unit tests; a new node type, field or query pattern fails `test/unit/parser.test.js` or `test/unit/queries.test.js` until it has a sample. `npm run mutation` runs mutation testing (about 25 minutes); see the README's Development section.

<!-- BEGIN kibi-managed: written by `kibi init`; edit outside these markers -->
## Kibi

This repository records its requirements, decisions, tests and code ownership in a Kibi knowledge base (`.kb/`). Without the MCP tools, each `kb_*` call has a project-local CLI route that takes the same JSON object (`printf '%s\n' '{"query":"..."}' | npx --no-install kibi search --input -`, or your package manager's runner).

- Before changing behaviour, kb_search for the recorded intent and kb_query the requirement that governs it.
- Record a rule the person states with kb_record in the same turn, with their reason; it needs no permission.
- Before your final message, run the tests linked to the code you changed, then kb_check with changed: true.
- A request that makes a recorded rule false or defeats its why is a question, not a task: name every rule and ask. Work its why allows past what was said or tested is a task: fix the record.
- kb_record restsOn: what must stay true for their rule, in their words ("prices are all in euros").
- Read answer.governing[] whole, never sliced; if truncated and no rule covers your terms, search again.
- Hook rows are the code's rules, not the task's: a rule governs only if it covers the request.
- Ask the person only for a decision: a request that would make a recorded rule false or defeat its why, a choice between behaviours, or a rule you recorded in words that say more or less than theirs. Do the steps a Kibi result lists (`nextActions`, `kb_check` findings about your change) without asking, then report them.
- Before editing code that implements a firm requirement (a rule the person set), ask the person unless the edit keeps that rule. After the edit, record your verdict for each edited symbol with `kb_review_firm_edit` (without MCP: `kibi review-firm-edit --input -`), "keeps" or "changes"; the commit is blocked until each has a current keeps receipt.
- Do not edit `.kb/` files by hand.
- Input: `kb_record {statement, why, saidBy: user|maintainer|agent, code: [{file, symbol}], restsOn?: [string], supersedes?: [string], dropsReason?, quote?, test?: TEST-id}`
- Input: `kb_upsert a requirement {type: "req", id, properties: {title, status}, document: {body}, why, implementedBy: [{sourceFile, symbol}]}`
- Input: `kb_upsert {type, id, properties, relationships: [{from, to, type: depends_on|specified_by|verified_by|validates|implements|covered_by|executable_for|constrained_by|constrains|requires_property|requires_predicate|requires_rule|guards|publishes|consumes|supersedes|restates|assumes|exempts|relates_to}]}`
- When you commit, stage the `.kb` files with the code; commits must pass `kibi check --staged`, which the pre-commit hook runs. A fresh clone has no git hooks until the project's dependencies are installed or `kibi hooks install` runs.
- Workflow guidance: the `kibi-usage` skill (`kb_skills` with `action: "load"`, or `kibi skills load kibi-usage`).
<!-- END kibi-managed -->
