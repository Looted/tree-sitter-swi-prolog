---
title: An unknown prefix or postfix operator is an error in its own clause
status: passing
verification_scope: end_to_end
verification_perspective: consumer
proof_contract:
  version: kibi.proof-contract.v1
  integration: unit
  success_policy: all_required_first_attempt
  kind: rule
  required_proofs:
    - symbol_id: SYM-proof-syntax-tests
      target: default
  predicate_source:
    recovers_from_unknown_operator:
      symbol_id: SYM-proof-recovers-from-unknown-operator
      export: recoversFromUnknownOperator
      harness_for:
        - SYM-grammar-rules
  domains:
    operator_position:
      symbol_id: SYM-proof-unknown-operator-positions
      export: UNKNOWN_OPERATOR_POSITIONS
  proves:
    - CLAIM-C6B7A283A9D4D6DD
origin:
  kind: agent
  recorded_at: '2026-11-02T12:19:23.864Z'
id: TEST-syntax-unknown-prefix-postfix
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-0d6cd074184c01d1e7126827
    test_id: TEST-syntax-unknown-prefix-postfix
    scope: end_to_end
    outcome: passed
    code_snapshot: 6fb4e432d6bfdfe8d4568c34987a8a51bd3028f6821caa4c3714eab1ec2b7f29
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-25T01:20:52.669Z'
    finished_at: '2026-12-25T01:21:03.563Z'
    artifact_digest: 3264845fe54d80d468ca6ca36f71aafb51fd5cac4bd778648374d516578bd297
    contract_hash: 11eecf9b1001a9706626a5bd18b1d89801afbe9664dc67cbb684c41e92072a86
    binding_hash: 5709377bc73966077800c689178ab3d24a9957d67ebe4b7ec3dfe2a8f85e9eac
    fingerprint: 0d6f3d8e0ad8835a911932b078f24715656b6aa79484996eba981648b32c8b2a
    fingerprint_components:
      contract: 11eecf9b1001a9706626a5bd18b1d89801afbe9664dc67cbb684c41e92072a86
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
      - symbol_id: SYM-proof-syntax-tests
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
      test_id: TEST-syntax-unknown-prefix-postfix
      domains:
        operator_position:
          symbol_id: SYM-proof-unknown-operator-positions
          members:
            - prefix
            - postfix
      predicates:
        recovers_from_unknown_operator:
          symbol_id: SYM-proof-recovers-from-unknown-operator
          arg_types:
            - operator_position
          rows:
            - args:
                - prefix
              value: true
            - args:
                - postfix
              value: true
    certificate_digest: eb74328d01aac9ec607610c29f28f0b3c118e343990b82c096f6edf5f950b464
    claim_bindings:
      - claim_key: CLAIM-C6B7A283A9D4D6DD
        requirement_id: REQ-AUTO-575A7DACDE738B4E
        fact_id: FACT-PROP-EC8D4F45D9A9B658
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - postfix
            - prefix
          predicate: recovers_from_unknown_operator
---
Rule certificate: Kibi calls recoversFromUnknownOperator on prefix and postfix and checks that each sample clause's error stays inside that clause.