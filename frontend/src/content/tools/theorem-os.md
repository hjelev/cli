---
name: TheoremOS
category: AI
short_description: Linux CLI for running mathematical research agents and checking candidate proofs with Lean 4.
description: |-
  TheoremOS saves candidate proofs, Lean diagnostics, and the final check result for each run. It checks the integrated proof against the original Lean statement.

  The [quickstart](https://github.com/HuggingMath/theorem-os/blob/main/examples/getting-started/README.md) shows Lean rejecting a preset candidate and checking the repaired proof locally. The replay needs no model credentials or Mathlib. New agent runs require compatible model credentials.
repository_url: https://github.com/HuggingMath/theorem-os
website: https://theoremos.top/
author: WestlakeNLP
license: AGPL-3.0-only
language: TypeScript
installation:
  - method: other
    command: >-
      git clone https://github.com/HuggingMath/theorem-os.git && cd theorem-os && bun install --frozen-lockfile
platforms:
  - Linux
tags:
  - ai-agents
  - cli
  - lean
  - formal-verification
  - mathematics
media: https://raw.githubusercontent.com/HuggingMath/theorem-os/main/docs/assets/replay.png
updated: '2026-11-30'
---
