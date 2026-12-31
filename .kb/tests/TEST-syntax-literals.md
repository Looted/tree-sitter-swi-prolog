---
title: Strings, codes and number forms parse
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
    parses_as_one_node:
      symbol_id: SYM-proof-parses-as-one-node
      export: parsesAsOneNode
      harness_for:
        - SYM-grammar-rules
  domains:
    syntax_form:
      symbol_id: SYM-proof-syntax-form-names
      export: SYNTAX_FORM_NAMES
  proves:
    - CLAIM-C8E851E2F5418F58
    - CLAIM-0F0CBF7A77F10443
    - CLAIM-2F9481620A72A719
    - CLAIM-35C1576D7ECFB775
    - CLAIM-AEDF558EE7E95F28
    - CLAIM-23188961D27133E5
    - CLAIM-F1BC06EEB0742D16
origin:
  kind: agent
  recorded_at: '2026-10-30T23:31:54.232Z'
id: TEST-syntax-literals
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-c51e6f1f26aeb84047f3eff3
    test_id: TEST-syntax-literals
    scope: end_to_end
    outcome: passed
    code_snapshot: f121732bc56acf55cbe581e9e729e4ec8758cd4d71e6c1cce39968be776eee40
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:53:44.160Z'
    finished_at: '2026-12-31T20:53:55.058Z'
    artifact_digest: bbf2b57e083e55fc874b4e618aa3104c936e6b53175a264d7f8f6a09821ae957
    contract_hash: d8968e18249223be50c82a9c824d95e0709e2911da12e7aef7d9463dc6f17fd9
    binding_hash: 90dab6ffbf656d7940d4a80016c72a6fa6cf5d789ff8b61dc1d475ac769844bd
    fingerprint: 5cd7ec0ee2bc95324df28d260d2820942a5532127f45cf65cf9a3e3230aba13b
    fingerprint_components:
      contract: d8968e18249223be50c82a9c824d95e0709e2911da12e7aef7d9463dc6f17fd9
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
      test_id: TEST-syntax-literals
      domains:
        syntax_form:
          symbol_id: SYM-proof-syntax-form-names
          members:
            - string
            - back_quoted_string
            - char_code
            - radix_integer
            - digit_groups
            - rational
            - special_float
            - unicode_atom
            - unicode_variable
            - multi_line_quoted_atom
            - multi_line_string
            - line_comment
            - block_comment
            - shebang
            - wasm_value
            - index_term
      predicates:
        parses_as_one_node:
          symbol_id: SYM-proof-parses-as-one-node
          arg_types:
            - syntax_form
          rows:
            - args:
                - string
              value: true
            - args:
                - back_quoted_string
              value: true
            - args:
                - char_code
              value: true
            - args:
                - radix_integer
              value: true
            - args:
                - digit_groups
              value: true
            - args:
                - rational
              value: true
            - args:
                - special_float
              value: true
            - args:
                - unicode_atom
              value: true
            - args:
                - unicode_variable
              value: true
            - args:
                - multi_line_quoted_atom
              value: true
            - args:
                - multi_line_string
              value: true
            - args:
                - line_comment
              value: true
            - args:
                - block_comment
              value: true
            - args:
                - shebang
              value: true
            - args:
                - wasm_value
              value: true
            - args:
                - index_term
              value: true
    certificate_digest: 8ff7909acac1648f0e215fdd34266f0e66d01cfc7b9104ab3321dfa1d12c9da1
    claim_bindings:
      - claim_key: CLAIM-C8E851E2F5418F58
        requirement_id: REQ-syntax-string-literal
        fact_id: FACT-PROP-42FD7466CEDBE4B7
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - string
          predicate: parses_as_one_node
      - claim_key: CLAIM-0F0CBF7A77F10443
        requirement_id: REQ-syntax-back-quoted-string
        fact_id: FACT-PROP-1C6DA1DCAFBA6347
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - back_quoted_string
          predicate: parses_as_one_node
      - claim_key: CLAIM-2F9481620A72A719
        requirement_id: REQ-syntax-char-code
        fact_id: FACT-PROP-68B74FE6E2645575
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - char_code
          predicate: parses_as_one_node
      - claim_key: CLAIM-35C1576D7ECFB775
        requirement_id: REQ-syntax-radix-integer
        fact_id: FACT-PROP-719F7EF35190AD05
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - radix_integer
          predicate: parses_as_one_node
      - claim_key: CLAIM-AEDF558EE7E95F28
        requirement_id: REQ-syntax-digit-groups
        fact_id: FACT-PROP-186C29C49361E3E5
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - digit_groups
          predicate: parses_as_one_node
      - claim_key: CLAIM-23188961D27133E5
        requirement_id: REQ-syntax-rational
        fact_id: FACT-PROP-F6925A13F6C1E441
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - rational
          predicate: parses_as_one_node
      - claim_key: CLAIM-F1BC06EEB0742D16
        requirement_id: REQ-syntax-special-float
        fact_id: FACT-PROP-28C39B472E014FF7
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - special_float
          predicate: parses_as_one_node
---
Rule certificate: `parsesExamples` parses every README example of a node type and checks the node it gives. Kibi calls it on every named node type of the generated parser (`NAMED_NODE_TYPES`, read from src/node-types.json) and checks that it holds for the literal types the requirement names.