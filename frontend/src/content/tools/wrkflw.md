---
name: wrkflw
category: DevOps & Cloud
short_description: Validate and Run GitHub Actions locally.
description: >-
  wrkflw is a command-line tool that runs GitHub Actions workflows locally,
  validating syntax and execution against the same environment GitHub would use,
  thereby catching CI failures before push.


  The TUI interface displays workflows, jobs, graphs and logs, while the gate
  command installs a pre-push hook to automatically run jobs, and the compare
  command matches local runs against completed GitHub runs job-by-job.


  Its architecture supports Docker, Podman, secure emulation and Kubernetes pod
  execution, includes a matrix-aware expression evaluator, and stores encrypted
  secrets using AES-256-GCM for reproducible local CI.
repository_url: https://github.com/bahdotsh/wrkflw
website: https://github.com/bahdotsh/wrkflw
author: bahdotsh
license: MIT
language: Rust
installation:
  - method: cargo
    command: cargo install wrkflw
  - method: pacman
    command: pacman -S wrkflw
  - method: nix
    command: nix-env -iA wrkflw
  - method: brew
    command: brew install wrkflw
  - method: eget
    command: eget bahdotsh/wrkflw
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ci
  - cli
  - devops
  - github
  - github-actions
  - hacktoberfest
  - ratatui
  - rust
  - tui
media: https://raw.githubusercontent.com/bahdotsh/wrkflw/main/demo.gif
logo: https://avatars.githubusercontent.com/u/26796930?v=4
updated: '2026-12-13'
repo_stars: 3378
repo_stars_recent: 15
repo_updated: "2026-11-26"
repo_created: "2025-03-29"
repo_release: "v0.9.0"
repo_release_date: "2026-11-26"
---
