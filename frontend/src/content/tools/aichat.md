---
name: aichat
category: AI
short_description: >-
  All-in-one LLM CLI tool featuring Shell Assistant, Chat-REPL, RAG, AI Tools &
  Agents, with access to OpenAI, Claude, Gemini, Ollama, Groq, a
description: >-
  aichat is an all-in-one Rust-based CLI tool that unifies dozens of LLM
  providers into a single terminal workflow for chat, shell command generation,
  RAG, and AI agents.  

  It supports interactive REPL sessions, command execution with safety
  confirmation, custom roles, function calling, local/remote RAG document
  search, and a local OpenAI-compatible API server.  

  Built for fast keyboard-driven terminal use, it works with cloud and local
  models alike and integrates smoothly with shell pipelines and scripts.
repository_url: https://github.com/sigoden/aichat
author: sigoden
license: Apache-2.0
language: Rust
installation:
  - method: pacman
    command: pacman -S aichat
  - method: nix
    command: nix-env -iA nixpkgs.aichat
  - method: pkg
    command: pkg install misc/aichat
  - method: brew
    command: brew install aichat
  - method: scoop
    command: scoop install aichat
  - method: cargo
    command: cargo install aichat
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ai
  - ai-agents
  - chatbot
  - claude
  - cli
  - function-calling
  - gemini
  - llm
  - ollama
  - openai
  - rag
  - rust
  - shell
  - webui
media: https://cli.masoko.net/uploads/aichat/media.png
logo: https://avatars.githubusercontent.com/u/4012553?v=4
updated: '2026-11-28'
repo_stars: 10642
repo_stars_recent: 30
repo_updated: "2026-02-23"
repo_created: "2023-03-03"
repo_release: "v0.30.0"
repo_release_date: "2025-07-06"
---
