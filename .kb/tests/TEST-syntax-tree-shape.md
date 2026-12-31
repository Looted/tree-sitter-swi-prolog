---
title: Top-level terms are clauses, directives or queries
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
  kind: exhaustive
  domain_source:
    symbol_id: SYM-grammar-top-level-term-types
    export: TOP_LEVEL_TERM_TYPES
  proves:
    - CLAIM-9A062D1E05238E80
origin:
  kind: agent
  recorded_at: '2026-10-30T23:32:10.523Z'
id: TEST-syntax-tree-shape
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-10bc461f78f680b079b40227
    test_id: TEST-syntax-tree-shape
    scope: end_to_end
    outcome: passed
    code_snapshot: f121732bc56acf55cbe581e9e729e4ec8758cd4d71e6c1cce39968be776eee40
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:53:44.160Z'
    finished_at: '2026-12-31T20:53:55.058Z'
    artifact_digest: bbf2b57e083e55fc874b4e618aa3104c936e6b53175a264d7f8f6a09821ae957
    contract_hash: fdbd9f09269656f3597feeee74374c74f903eb7e8fd80c690836355868bbb1c7
    binding_hash: 1547271ec9dceae0feb88921b5ac55b27f2fe8a0ddb0a918cb3830e9e8bafe37
    fingerprint: 4f311aebec5fec80c60d8c2a6474885396511a68ffaaf5f0448da770b2a44cd9
    fingerprint_components:
      contract: fdbd9f09269656f3597feeee74374c74f903eb7e8fd80c690836355868bbb1c7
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
    kind: exhaustive
    evidence_level: proved
    certificate:
      version: kibi.code-certificate.v1
      kind: exhaustive
      test_id: TEST-syntax-tree-shape
      domain:
        symbol_id: SYM-grammar-top-level-term-types
        members:
          - clause
          - directive
          - query
      results:
        - member: clause
          outcome: passed
        - member: directive
          outcome: passed
        - member: query
          outcome: passed
    certificate_digest: 0dc5cc29f6bdbf2551025912e453f098a658522d75f3b92ced1b6bd043551221
    claim_bindings:
      - claim_key: CLAIM-9A062D1E05238E80
        requirement_id: REQ-syntax-top-level-terms
        fact_id: FACT-PROP-D6F7BF045B03E8C4
        binding: derived
        scope: code
        obligation:
          kind: set_equals
          members:
            - clause
            - directive
            - query
---
Exhaustive certificate over `TOP_LEVEL_TERM_TYPES`, the top-level term types of the generated parser read from src/node-types.json: it must be exactly clause, directive and query, each parses at the top level, and a clause has head, neck and body fields.