---
title: highlights.scm captures every token type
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
  kind: exhaustive
  domain_source:
    symbol_id: SYM-grammar-token-types
    export: TOKEN_TYPES
  proves:
    - CLAIM-DEB5D69FD84767AB
origin:
  kind: agent
  recorded_at: '2026-10-30T23:32:35.219Z'
id: TEST-queries-highlights
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-8e74c003401d780c29dcffb4
    test_id: TEST-queries-highlights
    scope: end_to_end
    outcome: passed
    code_snapshot: f121732bc56acf55cbe581e9e729e4ec8758cd4d71e6c1cce39968be776eee40
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-31T20:53:44.160Z'
    finished_at: '2026-12-31T20:53:55.058Z'
    artifact_digest: bbf2b57e083e55fc874b4e618aa3104c936e6b53175a264d7f8f6a09821ae957
    contract_hash: 890a6f35bd8d7cc83747b62fe7c3fcb40b4913c4f48c91736bd1cd7ae3986996
    binding_hash: 2ddc0a330ef8d40e62b8c7e491651ad8ef9afa6a840191c3235bf59118257af7
    fingerprint: 56187cebfa061cdd746538947083f2feeaa03292eb02ba5e4b29865975c69e81
    fingerprint_components:
      contract: 890a6f35bd8d7cc83747b62fe7c3fcb40b4913c4f48c91736bd1cd7ae3986996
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
    kind: exhaustive
    evidence_level: proved
    certificate:
      version: kibi.code-certificate.v1
      kind: exhaustive
      test_id: TEST-queries-highlights
      domain:
        symbol_id: SYM-grammar-token-types
        members:
          - atom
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
      results:
        - member: atom
          outcome: passed
        - member: back_quoted_string
          outcome: passed
        - member: char_code
          outcome: passed
        - member: comment
          outcome: passed
        - member: end
          outcome: passed
        - member: float
          outcome: passed
        - member: integer
          outcome: passed
        - member: operator
          outcome: passed
        - member: rational
          outcome: passed
        - member: shebang
          outcome: passed
        - member: string
          outcome: passed
        - member: variable
          outcome: passed
    certificate_digest: a14f7e989698daf32eb0cc52d8e47d5a87ce46324c7708ac2e71b48610a8e374
    claim_bindings:
      - claim_key: CLAIM-DEB5D69FD84767AB
        requirement_id: REQ-queries-highlights-token-captures
        fact_id: FACT-PROP-3B87F50E8377E1C2
        binding: derived
        scope: code
        obligation:
          kind: set_equals
          members:
            - atom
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
---
Exhaustive certificate over `TOKEN_TYPES`, every token type of the generated parser read from src/node-types.json: highlights.scm captures each one.