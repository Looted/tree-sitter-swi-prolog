---
title: The Wasm parser loads in web-tree-sitter
status: passing
verification_scope: end_to_end
verification_perspective: consumer
proof_contract:
  version: kibi.proof-contract.v1
  integration: unit
  success_policy: all_required_first_attempt
  required_proofs:
    - symbol_id: SYM-proof-corpus-tests
      target: default
  kind: rule
  predicate_source:
    loads_in_web_tree_sitter:
      symbol_id: SYM-proof-loads-in-web-tree-sitter
      export: loadsInWebTreeSitter
      harness_for:
        - SYM-grammar-rules
  domains:
    wasm_file:
      source:
        reader: glob
        pattern: '*.wasm'
  proves:
    - CLAIM-2346716B42273929
origin:
  kind: agent
  recorded_at: '2026-10-30T23:33:09.018Z'
id: TEST-corpus-wasm
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-b5c561571e8a4c54303538ff
    test_id: TEST-corpus-wasm
    scope: end_to_end
    outcome: passed
    code_snapshot: f121732bc56acf55cbe581e9e729e4ec8758cd4d71e6c1cce39968be776eee40
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:53:44.160Z'
    finished_at: '2026-12-31T20:53:55.058Z'
    artifact_digest: bbf2b57e083e55fc874b4e618aa3104c936e6b53175a264d7f8f6a09821ae957
    contract_hash: 093203579ff0cf0c453254120ed21230364ef68e3aa63dd886424bb8f5d91abd
    binding_hash: d78e99727e90d83ad80f1882a4853f3350698d30c640612a57bf881df0d7ac0c
    fingerprint: f19e2522e4c1df3fadd75367390af35305b673ce7a6001561e5c5adf60f6b801
    fingerprint_components:
      contract: 093203579ff0cf0c453254120ed21230364ef68e3aa63dd886424bb8f5d91abd
      integration: af87672080273366855cb4df145063c269d9f3126f8fdd25ceb7fb1373fea76d
      command: 299e4663ffa1f966e4081e6a5aed2b64cbe3a0e010b03f09d04d5616344a1346
      bindings: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
      producer: 3f1ef45ea6f7a150dff44ba43ea098e729d8dcd4e35f67bb455191a7f38609be
    integration_id: unit
    producer:
      name: kibi-command-producer
    command_argv:
      - npx
      - '--no-install'
      - kibi
      - proof
      - run-steps
      - test/proof/steps.json
    run_outcome: passed
    proof_results:
      - symbol_id: SYM-proof-corpus-tests
        target: default
        outcome: passed
        binding: aggregate_run
        attempts:
          status: unavailable
    kind: rule
    evidence_level: proved
    certificate:
      version: kibi.code-certificate.v1
      kind: rule
      test_id: TEST-corpus-wasm
      domains:
        wasm_file:
          members:
            - tree-sitter-swi_prolog.wasm
      predicates:
        loads_in_web_tree_sitter:
          symbol_id: SYM-proof-loads-in-web-tree-sitter
          arg_types:
            - wasm_file
          rows:
            - args:
                - tree-sitter-swi_prolog.wasm
              value: true
    certificate_digest: 898588b93f89d893f7f73b36487d94193cf53bb710e25a9defd32e743571f9e9
    claim_bindings:
      - claim_key: CLAIM-2346716B42273929
        requirement_id: REQ-AUTO-2EB5D8FC1F5670C3
        fact_id: FACT-PROP-3CB88C0D09E2810A
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - tree-sitter-swi_prolog.wasm
          predicate: loads_in_web_tree_sitter
---
Rule certificate: steps.json builds the parser with `tree-sitter build --wasm`, then Kibi finds the `*.wasm` files in the repository root itself and calls `loadsInWebTreeSitter` on each: it loads the file in web-tree-sitter and parses a clause without errors.