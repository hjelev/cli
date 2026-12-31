---
name: mistral-vibe
category: AI
short_description: Minimal CLI coding agent by Mistral
description: >-
  Open-source CLI coding agent by Mistral (written primarily in Python with Rust
  components) that reads code, edits files, and runs shell commands from
  natural-language prompts.  

  Includes approval prompts for risky actions, configurable permissions and
  config.toml settings, skills/IDE integrations, programmatic mode, and optional
  telemetry controls.  

  Installs on macOS and Linux via the Mistral install script or via uv (uv tool
  install --python 3.14 mistral-vibe) across platforms.
repository_url: https://github.com/mistralai/mistral-vibe
author: mistralai
license: Apache-2.0
language: Python
installation:
  - method: script
    command: curl -LsSf https://mistral.ai/vibe/install.sh | bash
  - method: uv
    command: uv tool install mistral-vibe
  - method: pip
    command: pip install mistral-vibe
  - method: powershell
    command: >-
      powershell -ExecutionPolicy ByPass -c "irm
      https://astral.sh/uv/install.ps1 | iex"
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - coding-agent
  - llm
media: https://cli.masoko.net/uploads/mistral-vibe/media.png
logo: https://avatars.githubusercontent.com/u/132372032?s=200&v=4
updated: '2026-12-08'
repo_stars: 5839
repo_stars_recent: 196
repo_updated: "2026-12-30"
repo_created: "2025-12-08"
repo_release: "v3.2.10"
repo_release_date: "2026-12-30"
---
