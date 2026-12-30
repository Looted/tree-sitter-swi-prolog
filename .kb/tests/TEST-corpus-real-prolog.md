---
title: SWI-Prolog's own boot/ and library/ parse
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
origin:
  kind: agent
  recorded_at: '2026-10-30T23:32:59.425Z'
id: TEST-corpus-real-prolog
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-3637f02ad9943ede951d8180
    test_id: TEST-corpus-real-prolog
    scope: end_to_end
    outcome: passed
    code_snapshot: 6fb4e432d6bfdfe8d4568c34987a8a51bd3028f6821caa4c3714eab1ec2b7f29
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-25T01:20:52.669Z'
    finished_at: '2026-12-25T01:21:03.563Z'
    artifact_digest: 3264845fe54d80d468ca6ca36f71aafb51fd5cac4bd778648374d516578bd297
    contract_hash: 662295058add4c7d165413df194ca90d2ab73786888707ede78598dfc99706e6
    binding_hash: 5c69c97c9c86ca6b7fab4dbac308aa85d6c0676192f4cd18e532fb18d23ae1c6
    fingerprint: 5c68291f608560e286f09a50c79cacf095401f32e3c14ac8008b93e2c2b3ba7b
    fingerprint_components:
      contract: 662295058add4c7d165413df194ca90d2ab73786888707ede78598dfc99706e6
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
    kind: e2e
    evidence_level: tested
---
End-to-end test `SWI-Prolog's own boot/ and library/ parse` in test/proof/corpus.test.js, run through `kibi prove`.
