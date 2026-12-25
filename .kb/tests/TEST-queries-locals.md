---
title: locals.scm scopes variables to their clause, directive or query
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
    symbol_id: SYM-grammar-top-level-term-types
    export: TOP_LEVEL_TERM_TYPES
  proves:
    - CLAIM-C20A8BA7A7156E99
origin:
  kind: agent
  recorded_at: '2026-10-30T23:32:51.654Z'
id: TEST-queries-locals
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-90829d48c05813d9b9b3eeab
    test_id: TEST-queries-locals
    scope: end_to_end
    outcome: passed
    code_snapshot: 6fb4e432d6bfdfe8d4568c34987a8a51bd3028f6821caa4c3714eab1ec2b7f29
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-25T01:20:52.669Z'
    finished_at: '2026-12-25T01:21:03.563Z'
    artifact_digest: 3264845fe54d80d468ca6ca36f71aafb51fd5cac4bd778648374d516578bd297
    contract_hash: aae66c5049558a5be350d6f576bd4580c38e6253e519f137bfda94ded17d6aa9
    binding_hash: b733137ce8c8442921146ef1ff07b26b50ffeda791c598b8724cc1a888602d09
    fingerprint: 94330b0dc3635b971944b0771a8394edf730381002a4f5120c569c690e331a21
    fingerprint_components:
      contract: aae66c5049558a5be350d6f576bd4580c38e6253e519f137bfda94ded17d6aa9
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
      test_id: TEST-queries-locals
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
    certificate_digest: a684a56a65de0eb31fefcc5463cf448548441f401d3e0a69a7ad086d9f2db4ee
    claim_bindings:
      - claim_key: CLAIM-C20A8BA7A7156E99
        requirement_id: REQ-AUTO-8646498CAB4538B3
        fact_id: FACT-PROP-AF865207702FB697
        binding: derived
        scope: code
        obligation:
          kind: set_equals
          members:
            - clause
            - directive
            - query
---
Exhaustive certificate over `TOP_LEVEL_TERM_TYPES`: locals.scm makes every top-level term type of the generated parser a scope, and every variable reference sits in exactly one scope.