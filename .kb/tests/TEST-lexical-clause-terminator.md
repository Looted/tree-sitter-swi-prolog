---
title: A . before layout, a % comment or the end of the input ends the clause
status: passing
verification_scope: end_to_end
verification_perspective: consumer
proof_contract:
  version: kibi.proof-contract.v1
  integration: unit
  success_policy: all_required_first_attempt
  kind: rule
  required_proofs:
    - symbol_id: SYM-proof-lexical-tests
      target: default
  predicate_source:
    ends_clause_before:
      symbol_id: SYM-proof-ends-clause-before
      export: endsClauseBefore
      harness_for:
        - SYM-scanner-scan
        - SYM-scanner-is-layout
        - SYM-grammar-rules
  domains:
    follower:
      symbol_id: SYM-grammar-clause-end-followers
      export: CLAUSE_END_FOLLOWERS
  proves:
    - CLAIM-DF75498C8D46506A
origin:
  kind: agent
  recorded_at: '2026-11-02T15:32:04.772Z'
id: TEST-lexical-clause-terminator
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-20fd815336e9302fd2f470f9
    test_id: TEST-lexical-clause-terminator
    scope: end_to_end
    outcome: passed
    code_snapshot: bd16ec4f789b87053c7e20258262581f409108a1d4130754ce0021e2a67e1b86
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-25T00:52:09.145Z'
    finished_at: '2026-12-25T00:52:20.123Z'
    artifact_digest: 9ae7292fedee5b4d64380fa43c1f7f9a24ce0d160b681278260f177f8c59a2ed
    contract_hash: 9595e1f0481f7b464bcc00832045f83e161c6ab6bac3008f93f2fd72cf724d29
    binding_hash: 20b44edca9e53c908856e9eda4db32f6011037224cab547568a8d802701bf015
    fingerprint: 1345857c571ee063a4184eaa4f8b796452205204e6f24c47fe96f9f7988673b0
    fingerprint_components:
      contract: 9595e1f0481f7b464bcc00832045f83e161c6ab6bac3008f93f2fd72cf724d29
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
      - symbol_id: SYM-proof-lexical-tests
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
      test_id: TEST-lexical-clause-terminator
      domains:
        follower:
          symbol_id: SYM-grammar-clause-end-followers
          members:
            - U+0009
            - U+000A
            - U+000B
            - U+000C
            - U+000D
            - U+0020
            - U+0085
            - U+00A0
            - U+1680
            - U+2000
            - U+2001
            - U+2002
            - U+2003
            - U+2004
            - U+2005
            - U+2006
            - U+2007
            - U+2008
            - U+2009
            - U+200A
            - U+2028
            - U+2029
            - U+202F
            - U+205F
            - U+3000
            - line_comment
            - end_of_input
      predicates:
        ends_clause_before:
          symbol_id: SYM-proof-ends-clause-before
          arg_types:
            - follower
          rows:
            - args:
                - U+0009
              value: true
            - args:
                - U+000A
              value: true
            - args:
                - U+000B
              value: true
            - args:
                - U+000C
              value: true
            - args:
                - U+000D
              value: true
            - args:
                - U+0020
              value: true
            - args:
                - U+0085
              value: true
            - args:
                - U+00A0
              value: true
            - args:
                - U+1680
              value: true
            - args:
                - U+2000
              value: true
            - args:
                - U+2001
              value: true
            - args:
                - U+2002
              value: true
            - args:
                - U+2003
              value: true
            - args:
                - U+2004
              value: true
            - args:
                - U+2005
              value: true
            - args:
                - U+2006
              value: true
            - args:
                - U+2007
              value: true
            - args:
                - U+2008
              value: true
            - args:
                - U+2009
              value: true
            - args:
                - U+200A
              value: true
            - args:
                - U+2028
              value: true
            - args:
                - U+2029
              value: true
            - args:
                - U+202F
              value: true
            - args:
                - U+205F
              value: true
            - args:
                - U+3000
              value: true
            - args:
                - line_comment
              value: true
            - args:
                - end_of_input
              value: true
    certificate_digest: e79ba8663d76d2623f8f53963740ada1fdcb72a2cc44a378b611d3be3592d460
    claim_bindings:
      - claim_key: CLAIM-DF75498C8D46506A
        requirement_id: REQ-AUTO-86BD3B0BF0F0C58F
        fact_id: FACT-PROP-25AF559EEDB7C48E
        binding: derived
        scope: harness
        obligation:
          kind: every_member
          members:
            - U+0009
            - U+000A
            - U+000B
            - U+000C
            - U+000D
            - U+0020
            - U+0085
            - U+00A0
            - U+1680
            - U+2000
            - U+2001
            - U+2002
            - U+2003
            - U+2004
            - U+2005
            - U+2006
            - U+2007
            - U+2008
            - U+2009
            - U+200A
            - U+2028
            - U+2029
            - U+202F
            - U+205F
            - U+3000
            - end_of_input
            - line_comment
          predicate: ends_clause_before
---
Parses a clause ended by a `.` before each member of CLAUSE_END_FOLLOWERS (grammar/lexical.js), after a fact and after a rule body, and leaves a rule certificate over that domain for Kibi to re-check.
