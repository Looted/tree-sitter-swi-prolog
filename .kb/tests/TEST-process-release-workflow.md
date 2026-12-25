---
title: The Release workflow creates the tag and release
status: passing
verification_scope: end_to_end
verification_perspective: consumer
proof_contract:
  version: kibi.proof-contract.v1
  integration: unit
  success_policy: all_required_first_attempt
  kind: source
  required_proofs:
    - symbol_id: SYM-proof-process-tests
      target: default
  source:
    reader: yaml
    file: .github/workflows/release.yml
    path: jobs.github.steps
    select: items
    field: run
  proves:
    - CLAIM-F6B3DF6E32FAF19E
origin:
  kind: agent
  recorded_at: '2026-11-02T12:14:42.981Z'
id: TEST-process-release-workflow
type: test
proof_receipts:
  - version: kibi.proof-receipt.v2
    receipt_id: PR-ddd4233f409a9a66c9ce6a2e
    test_id: TEST-process-release-workflow
    scope: end_to_end
    outcome: passed
    code_snapshot: bd16ec4f789b87053c7e20258262581f409108a1d4130754ce0021e2a67e1b86
    environment_hash: 0cc9b1056827c082ba7fde13e12a6fc34fc4f1aaab90a190610d3107646ae956
    started_at: '2026-12-25T00:52:09.145Z'
    finished_at: '2026-12-25T00:52:20.123Z'
    artifact_digest: 9ae7292fedee5b4d64380fa43c1f7f9a24ce0d160b681278260f177f8c59a2ed
    contract_hash: 507ab8340b7d984f8777ae47e59ee9fc54d7e267d9414a9f31dbe48b94a1c284
    binding_hash: fe66ca1f9207110e171029c61029550babece5de74e05bb896662fd33f137263
    fingerprint: 0ece3c91d82383f8b1cd6b74e1f733f9144053b04c31f8942ba759bb52d5375c
    fingerprint_components:
      contract: 507ab8340b7d984f8777ae47e59ee9fc54d7e267d9414a9f31dbe48b94a1c284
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
      - symbol_id: SYM-proof-process-tests
        target: default
        outcome: passed
        binding: aggregate_run
        attempts:
          status: unavailable
    kind: source
    evidence_level: proved
    certificate:
      version: kibi.code-certificate.v1
      kind: source
      test_id: TEST-process-release-workflow
      source:
        reader: yaml
        file: .github/workflows/release.yml
        path: jobs.github.steps
        select: items
        field: run
      model:
        members:
          - |-
            scripts/release-notes.sh "$VERSION" > "$RUNNER_TEMP/notes.md"
            gh release create "v$VERSION" *.wasm tree-sitter-swi-prolog.tar.gz \
              --target "$GITHUB_SHA" --title "tree-sitter-swi-prolog $VERSION" \
              --notes-file "$RUNNER_TEMP/notes.md"
          - |
            tree-sitter build --wasm
            git ls-files > "$RUNNER_TEMP/files"
            tar czf tree-sitter-swi-prolog.tar.gz -T "$RUNNER_TEMP/files"
        sequence:
          - |
            tree-sitter build --wasm
            git ls-files > "$RUNNER_TEMP/files"
            tar czf tree-sitter-swi-prolog.tar.gz -T "$RUNNER_TEMP/files"
          - |-
            scripts/release-notes.sh "$VERSION" > "$RUNNER_TEMP/notes.md"
            gh release create "v$VERSION" *.wasm tree-sitter-swi-prolog.tar.gz \
              --target "$GITHUB_SHA" --title "tree-sitter-swi-prolog $VERSION" \
              --notes-file "$RUNNER_TEMP/notes.md"
    certificate_digest: 607db4d889fe33d52e427aaad73a8a6639550ee085d25f076a76cb7c60ed1e06
    claim_bindings:
      - claim_key: CLAIM-F6B3DF6E32FAF19E
        requirement_id: REQ-AUTO-65EF0234A0D677D8
        fact_id: FACT-PROP-76000F194637230E
        binding: derived
        scope: source
        obligation:
          kind: set_relation
          members:
            - |-
              scripts/release-notes.sh "$VERSION" > "$RUNNER_TEMP/notes.md"
              gh release create "v$VERSION" *.wasm tree-sitter-swi-prolog.tar.gz \
                --target "$GITHUB_SHA" --title "tree-sitter-swi-prolog $VERSION" \
                --notes-file "$RUNNER_TEMP/notes.md"
          operator: includes
---
Source certificate: Kibi reads the `run` of each step of the `github` job in .github/workflows/release.yml and checks the requirement's fact against it.