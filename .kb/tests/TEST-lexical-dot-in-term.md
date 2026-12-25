---
title: A . before any other character does not end the clause
status: passing
verification_scope: end_to_end
verification_perspective: consumer
proof_contract:
  version: kibi.proof-contract.v1
  integration: unit
  success_policy: all_required_first_attempt
  required_proofs:
    - symbol_id: SYM-proof-lexical-tests
      target: default
origin:
  kind: agent
  recorded_at: '2026-11-02T15:32:05.995Z'
id: TEST-lexical-dot-in-term
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-8c6f4d781f98565a3f18c40e
    test_id: TEST-lexical-dot-in-term
    scope: end_to_end
    outcome: passed
    code_snapshot: bd16ec4f789b87053c7e20258262581f409108a1d4130754ce0021e2a67e1b86
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-25T00:52:09.145Z'
    finished_at: '2026-12-25T00:52:20.123Z'
    artifact_digest: 9ae7292fedee5b4d64380fa43c1f7f9a24ce0d160b681278260f177f8c59a2ed
    contract_hash: 31e8997fdd62a36799a01f0dcd283a68a70f2012c5eea7187ba81c95fb24b1c3
    binding_hash: 4dd22c4087b584d5a7e4a0dcb7fc3de87cb26def34d36bf262d804d7b146ba6c
    fingerprint: fe2af42807660d566b6d817d46df781f4b5833ee0114856ed790006bade1a5ea
    fingerprint_components:
      contract: 31e8997fdd62a36799a01f0dcd283a68a70f2012c5eea7187ba81c95fb24b1c3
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
      - symbol_id: SYM-proof-lexical-tests
        target: default
        outcome: passed
        binding: aggregate_run
        attempts:
          status: unavailable
    kind: e2e
    evidence_level: tested
---
Parses a `.` followed by every character of the Basic Multilingual Plane that is not layout or `%`, and a few characters beyond it, and checks that none of them ends the clause.
