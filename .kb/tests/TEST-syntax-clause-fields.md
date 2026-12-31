---
title: A fact has a head; a rule has head, neck and body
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
    has_clause_fields:
      symbol_id: SYM-proof-has-clause-fields
      export: hasClauseFields
      harness_for:
        - SYM-grammar-rules
  domains:
    clause_kind:
      symbol_id: SYM-proof-clause-kinds
      export: CLAUSE_KINDS
  proves:
    - CLAIM-5D5018E42881624F
origin:
  kind: agent
  recorded_at: '2026-12-31T20:38:54.190Z'
id: TEST-syntax-clause-fields
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-ae5d1500cff7b46bf80db6d8
    test_id: TEST-syntax-clause-fields
    scope: end_to_end
    outcome: passed
    code_snapshot: f121732bc56acf55cbe581e9e729e4ec8758cd4d71e6c1cce39968be776eee40
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:53:44.160Z'
    finished_at: '2026-12-31T20:53:55.058Z'
    artifact_digest: bbf2b57e083e55fc874b4e618aa3104c936e6b53175a264d7f8f6a09821ae957
    contract_hash: 4bb88ddba21eb6b1143f34e08b95375a08de5e8107bb8cea5d560f829538ab9b
    binding_hash: 93ea8506dd663c5d55c159a7334427a3ad379ee23139a6acddb827edcb6db1d4
    fingerprint: 79d25be5a0000beda1e51e739b79385f7989e1190cd31d15354e0a2bdc4e7810
    fingerprint_components:
      contract: 4bb88ddba21eb6b1143f34e08b95375a08de5e8107bb8cea5d560f829538ab9b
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
      test_id: TEST-syntax-clause-fields
      domains:
        clause_kind:
          symbol_id: SYM-proof-clause-kinds
          members:
            - fact
            - rule
      predicates:
        has_clause_fields:
          symbol_id: SYM-proof-has-clause-fields
          arg_types:
            - clause_kind
          rows:
            - args:
                - fact
              value: true
            - args:
                - rule
              value: true
    certificate_digest: 607073673e7a5b700c04e50be227297270c3c57b0cf2391f3a51f672674b259e
    claim_bindings:
      - claim_key: CLAIM-5D5018E42881624F
        requirement_id: REQ-syntax-clause-fields
        fact_id: FACT-PROP-A5732D26C76FD84B
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - fact
            - rule
          predicate: has_clause_fields
---
Proves that a fact has only a `head` field and that a rule (with each neck, `:-`, `-->` and `=>`) has `head`, `neck` and `body` fields, so tools can read clauses by field. A rule certificate: Kibi calls hasClauseFields on each kind of clause (CLAUSE_KINDS in test/proof/harness.js).