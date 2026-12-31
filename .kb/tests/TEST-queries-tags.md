---
title: tags.scm tags definitions, modules and calls
status: passing
verification_scope: end_to_end
verification_perspective: consumer
proof_contract:
  version: kibi.proof-contract.v1
  integration: unit
  success_policy: all_required_first_attempt
  required_proofs:
    - symbol_id: SYM-proof-queries-tests
      target: default
  kind: rule
  predicate_source:
    tags_expected_names:
      symbol_id: SYM-proof-tags-expected-names
      export: tagsExpectedNames
      harness_for:
        - SYM-queries-tags
  domains:
    tag_kind:
      symbol_id: SYM-queries-tag-kinds
      export: TAG_KINDS
  proves:
    - CLAIM-8729C79E75AF4D44
    - CLAIM-00388A325968D677
    - CLAIM-FEBE057C326CAF28
origin:
  kind: agent
  recorded_at: '2026-10-30T23:32:43.386Z'
id: TEST-queries-tags
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-0f309cb4213d215588074488
    test_id: TEST-queries-tags
    scope: end_to_end
    outcome: passed
    code_snapshot: 2b7c8432f572ad7545183fdd10905934c2de38033258a538dd9d34c825268322
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:57:51.246Z'
    finished_at: '2026-12-31T20:57:52.305Z'
    artifact_digest: a2d84bfd38189bafefd4ade07443af9860068947ea68b51d1503699a1392d09c
    contract_hash: 17a0e7e8c3935fd16d0887197991c8c5b139e40bee1689e024c1c31fdf3034cb
    binding_hash: d0106821a8aa6471220736c8134823d13e76fdd0dfe120e2fa3e568c2c29745f
    fingerprint: 1faec6fcf4a46057b2b07948612966bbe0cafce37b31a8468b2f0168e9e15a76
    fingerprint_components:
      contract: 17a0e7e8c3935fd16d0887197991c8c5b139e40bee1689e024c1c31fdf3034cb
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
      - symbol_id: SYM-proof-queries-tests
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
      test_id: TEST-queries-tags
      domains:
        tag_kind:
          symbol_id: SYM-queries-tag-kinds
          members:
            - definition.function
            - definition.module
            - reference.call
      predicates:
        tags_expected_names:
          symbol_id: SYM-proof-tags-expected-names
          arg_types:
            - tag_kind
          rows:
            - args:
                - definition.function
              value: true
            - args:
                - definition.module
              value: true
            - args:
                - reference.call
              value: true
    certificate_digest: 01ab041cd5872f823726e569bdb795aeb850b2d022ca343468b11d48d8a67231
    claim_bindings:
      - claim_key: CLAIM-8729C79E75AF4D44
        requirement_id: REQ-tags-predicate-definitions
        fact_id: FACT-PROP-B94D3E7136F572CB
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - definition.function
          predicate: tags_expected_names
      - claim_key: CLAIM-00388A325968D677
        requirement_id: REQ-tags-module-declarations
        fact_id: FACT-PROP-830D72B4CAB7FDA3
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - definition.module
          predicate: tags_expected_names
      - claim_key: CLAIM-FEBE057C326CAF28
        requirement_id: REQ-tags-calls
        fact_id: FACT-PROP-53AF835021B79D60
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - reference.call
          predicate: tags_expected_names
---
Exhaustive certificate over `TAG_KINDS`, the tag kinds read from tags.scm: each one tags the README cases (plain, module-qualified and guarded single-sided-unification heads, module declarations, calls).