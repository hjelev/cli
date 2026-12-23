---
name: llmfit
category: AI
short_description: >-
  Hundreds of models & providers. One command to find what runs on your
  hardware.
description: >-
  Hardware-aware LLM sizing: Automatically inspects your CPU, system RAM, and
  GPU VRAM to evaluate which open-source large language models can actually run
  on your local machine.


  Interactive TUI & CLI: Features a terminal user interface and command-line
  options to rank, filter, and score hundreds of models across quality, speed,
  and quantization formats.


  Runtime provider integration: Connects with local inference backends like
  Ollama, llama.cpp, MLX, and LM Studio to benchmark and manage real-world
  execution.
repository_url: https://github.com/AlexsJones/llmfit
author: AlexsJones
license: MIT
language: Rust
installation:
  - method: pacman
    command: pacman -S llmfit-bin
  - method: nix
    command: nix-env -iA llmfit
  - method: brew
    command: brew install llmfit
  - method: port
    command: sudo port install llmfit
  - method: scoop
    command: scoop install llmfit
  - method: script
    command: curl -fsSL https://llmfit.axjns.dev/install.sh | sh
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - gguf
  - llm
  - localai
  - mlx
  - skill
  - unsloth
media: https://raw.githubusercontent.com/AlexsJones/llmfit/main/assets/demo.gif
logo: https://raw.githubusercontent.com/AlexsJones/llmfit/main/assets/icon.svg
updated: '2026-11-18'
repo_stars: 41854
repo_stars_recent: 2182
repo_updated: "2026-12-23"
repo_created: "2026-02-15"
repo_release: "v1.1.27"
repo_release_date: "2026-12-21"
---
