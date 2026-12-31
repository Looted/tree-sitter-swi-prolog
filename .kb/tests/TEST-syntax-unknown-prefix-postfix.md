---
title: An unknown prefix or postfix operator is an error in its own clause
status: passing
verification_scope: end_to_end
verification_perspective: consumer
proof_contract:
  version: kibi.proof-contract.v1
  integration: unit
  success_policy: all_required_first_attempt
  required_proofs:
    - symbol_id: SYM-proof-syntax-tests
      target: default
  kind: rule
  predicate_source:
    error_stays_in_clause:
      symbol_id: SYM-proof-error-stays-in-clause
      export: errorStaysInClause
      harness_for:
        - SYM-grammar-rules
    recovers_at_next_clause:
      symbol_id: SYM-proof-recovers-at-next-clause
      export: recoversAtNextClause
      harness_for:
        - SYM-grammar-rules
  domains:
    operator_position:
      symbol_id: SYM-proof-unknown-operator-positions
      export: UNKNOWN_OPERATOR_POSITIONS
  proves:
    - CLAIM-DDE7F2C57D41733A
    - CLAIM-C2251A9A6A024B74
origin:
  kind: agent
  recorded_at: '2026-11-02T12:19:23.864Z'
id: TEST-syntax-unknown-prefix-postfix
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-2a824976cce0a8cf90b9a663
    test_id: TEST-syntax-unknown-prefix-postfix
    scope: end_to_end
    outcome: passed
    code_snapshot: f121732bc56acf55cbe581e9e729e4ec8758cd4d71e6c1cce39968be776eee40
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:53:44.160Z'
    finished_at: '2026-12-31T20:53:55.058Z'
    artifact_digest: bbf2b57e083e55fc874b4e618aa3104c936e6b53175a264d7f8f6a09821ae957
    contract_hash: 2040cfa63da1669ad700964816c2ddbe6cdc67c9f02723e145979f2dee7cbdba
    binding_hash: 94cd288ff4fbfb6735881792f34f237557b136c543dc5edf8c7424c8dd931570
    fingerprint: 8a7ff06c8124248abdd58176b937fbd1e3705e7f72ab69de9e42081a919da898
    fingerprint_components:
      contract: 2040cfa63da1669ad700964816c2ddbe6cdc67c9f02723e145979f2dee7cbdba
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
        error_stays_in_clause:
          symbol_id: SYM-proof-error-stays-in-clause
          arg_types:
            - operator_position
          rows:
            - args:
                - prefix
              value: true
            - args:
                - postfix
              value: true
        recovers_at_next_clause:
          symbol_id: SYM-proof-recovers-at-next-clause
          arg_types:
            - operator_position
          rows:
            - args:
                - prefix
              value: true
            - args:
                - postfix
              value: true
    certificate_digest: 1c6ccac40230bcbc06516a24bbe54ebe1680134d48fdb7c62004166bf6f5ae6e
    claim_bindings:
      - claim_key: CLAIM-DDE7F2C57D41733A
        requirement_id: REQ-unknown-operator-error-in-clause
        fact_id: FACT-PROP-33EC738BCB488F7E
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - postfix
            - prefix
          predicate: error_stays_in_clause
      - claim_key: CLAIM-C2251A9A6A024B74
        requirement_id: REQ-unknown-operator-recovery
        fact_id: FACT-PROP-C3037FAEFA64E797
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - postfix
            - prefix
          predicate: recovers_at_next_clause
---
Rule certificate: Kibi calls recoversFromUnknownOperator on prefix and postfix and checks that each sample clause's error stays inside that clause.