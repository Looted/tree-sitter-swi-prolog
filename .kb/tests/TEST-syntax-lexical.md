---
title: 'Unicode names, multi-line quotes, comments and #! parse'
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
    - CLAIM-059852D8466742B7
    - CLAIM-F0ABE2285C580D61
    - CLAIM-8D148BF16745B66F
    - CLAIM-BC0FC4A1CC4A1354
origin:
  kind: agent
  recorded_at: '2026-10-30T23:32:02.320Z'
id: TEST-syntax-lexical
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-441a8503c134b0ebcc534256
    test_id: TEST-syntax-lexical
    scope: end_to_end
    outcome: passed
    code_snapshot: 89e3c1bf1b8f96213ed550dcad360a990c90f5dc7794cf5345519e9d2d61cc5b
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:54:59.088Z'
    finished_at: '2026-12-31T20:54:59.616Z'
    artifact_digest: 67fc174c7434baf1136b91d9ddd61e6e276e5c93a1151bba8c79e89a4c038ac8
    contract_hash: ebedf7c2a7b189f32cd4fe084089ee7493c5addce449156aa9da353de214935e
    binding_hash: eea96b9ae3f389397754bcf5016ac3940e13539d45dba67475fd3ea134995f33
    fingerprint: 8b6ca25602f0b52f3fb966ec084fe995ae49e656209dd0421994fe23563626ae
    fingerprint_components:
      contract: ebedf7c2a7b189f32cd4fe084089ee7493c5addce449156aa9da353de214935e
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
      test_id: TEST-syntax-lexical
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
    certificate_digest: d4b1d594ea9b993a378d8d0796b31e1ba486b201ff875eff1fd69c55aa069526
    claim_bindings:
      - claim_key: CLAIM-059852D8466742B7
        requirement_id: REQ-syntax-unicode-names
        fact_id: FACT-PROP-AD07520882EE0BE7
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - unicode_atom
            - unicode_variable
          predicate: parses_as_one_node
      - claim_key: CLAIM-F0ABE2285C580D61
        requirement_id: REQ-syntax-multi-line-quotes
        fact_id: FACT-PROP-81595D3EB8B04821
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - multi_line_quoted_atom
            - multi_line_string
          predicate: parses_as_one_node
      - claim_key: CLAIM-8D148BF16745B66F
        requirement_id: REQ-syntax-comments
        fact_id: FACT-PROP-500FAD7A44A8B967
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - block_comment
            - line_comment
          predicate: parses_as_one_node
      - claim_key: CLAIM-BC0FC4A1CC4A1354
        requirement_id: REQ-syntax-shebang
        fact_id: FACT-PROP-9B7A88CB8624A420
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - shebang
          predicate: parses_as_one_node
---
Rule certificate: `parsesExamples` parses every README example of a node type (Unicode atoms and variables, multi-line quoted text, both comment forms, `#!`) and checks the node it gives. Kibi calls it on every named node type of the generated parser.