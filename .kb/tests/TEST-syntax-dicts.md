---
title: Dicts and functional notation on dicts parse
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
    parses_as_node_type:
      symbol_id: SYM-proof-parses-examples
      export: parsesExamples
      harness_for:
        - SYM-grammar-rules
  domains:
    node_type:
      symbol_id: SYM-grammar-named-node-types
      export: NAMED_NODE_TYPES
  proves:
    - CLAIM-5AAC7CF048520C20
origin:
  kind: agent
  recorded_at: '2026-10-30T23:31:45.164Z'
id: TEST-syntax-dicts
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-0beb1f8549a1164ec5c17bee
    test_id: TEST-syntax-dicts
    scope: end_to_end
    outcome: passed
    code_snapshot: 89e3c1bf1b8f96213ed550dcad360a990c90f5dc7794cf5345519e9d2d61cc5b
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:54:47.295Z'
    finished_at: '2026-12-31T20:54:47.779Z'
    artifact_digest: 0c72100affb48ccc73aea3b20595d82123d7fc539d3923cc8d70f2362edf4f6b
    contract_hash: ae0a0722f6445f909d9b278d24d0e4daf401473d1ca6f281334527df55c6810b
    binding_hash: cdb7bcb18bfd2f915b39fe2c6e170e889f7c40655061a3bc584c62e9800fa971
    fingerprint: 375cd66dd287d82fa5b5eec5ba0de039f758b6de10a7ee950cea98fa8c41c8d4
    fingerprint_components:
      contract: ae0a0722f6445f909d9b278d24d0e4daf401473d1ca6f281334527df55c6810b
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
      test_id: TEST-syntax-dicts
      domains:
        node_type:
          symbol_id: SYM-grammar-named-node-types
          members:
            - arguments
            - atom
            - binary_operation
            - clause
            - compound_term
            - curly_term
            - dict
            - dict_call
            - dict_pair
            - directive
            - index_term
            - list
            - parenthesized_term
            - prefix_operation
            - query
            - source_file
            - back_quoted_string
            - char_code
            - comment
            - end
            - float
            - integer
            - operator
            - rational
            - shebang
            - string
            - variable
      predicates:
        parses_as_node_type:
          symbol_id: SYM-proof-parses-examples
          arg_types:
            - node_type
          rows:
            - args:
                - arguments
              value: false
            - args:
                - atom
              value: true
            - args:
                - binary_operation
              value: false
            - args:
                - clause
              value: false
            - args:
                - compound_term
              value: false
            - args:
                - curly_term
              value: false
            - args:
                - dict
              value: true
            - args:
                - dict_call
              value: true
            - args:
                - dict_pair
              value: false
            - args:
                - directive
              value: false
            - args:
                - index_term
              value: false
            - args:
                - list
              value: false
            - args:
                - parenthesized_term
              value: false
            - args:
                - prefix_operation
              value: false
            - args:
                - query
              value: false
            - args:
                - source_file
              value: false
            - args:
                - back_quoted_string
              value: true
            - args:
                - char_code
              value: true
            - args:
                - comment
              value: true
            - args:
                - end
              value: false
            - args:
                - float
              value: true
            - args:
                - integer
              value: true
            - args:
                - operator
              value: false
            - args:
                - rational
              value: true
            - args:
                - shebang
              value: true
            - args:
                - string
              value: true
            - args:
                - variable
              value: true
    certificate_digest: 81d6561eab543a830f3b32f0377ae763505977bc49c9f1ec6316865789cd36a7
    claim_bindings:
      - claim_key: CLAIM-5AAC7CF048520C20
        requirement_id: REQ-AUTO-A16F3692FC411659
        fact_id: FACT-PROP-0B14A4D6D17D13B1
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - dict
            - dict_call
          predicate: parses_as_node_type
---
Rule certificate: `parsesExamples` parses every README example of a node type and checks the node it gives. Kibi calls it on every named node type of the generated parser and checks that it holds for `dict` and `dict_call`.