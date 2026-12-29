---
name: SuperCI
category: DevOps & Cloud
short_description: Route GitHub Actions and GitLab CI jobs to your own machines or cloud runners
description: >-
  SuperCI sends each CI job to the first available runner in an order you choose.
  You can use your own computers first, then send overflow to cloud runners.

  Run a GitHub Actions workflow on uncommitted changes with
  `superci runs create --workflow=.github/workflows/ci.yml`.
  Use `superci dashboard` to connect providers and inspect runs.

  The control plane runs in your cloud account. Infrastructure charges may apply.
repository_url: https://github.com/supercorp-ai/superci
website: https://superci.dev
author: supercorp-ai
license: MIT
language: Rust
installation:
  - method: brew
    command: brew install supercorp-ai/tap/superci
  - method: cargo
    command: cargo install superci
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - ci
  - devops
  - github-actions
  - gitlab-ci
  - self-hosted
media: https://raw.githubusercontent.com/supercorp-ai/superci/main/.github/readme/agents-light.webp
logo: https://superci.dev/assets/apple-touch-icon.b4708b75e8.png
updated: '2026-12-29'
---
