---
name: elia
category: AI
short_description: >-
  A snappy, keyboard-centric terminal user interface for interacting with large
  language models. Chat with ChatGPT, Claude, Llama 3, Phi 3
description: >-
  elia is a terminal user interface for chatting with large language models such
  as ChatGPT, Claude, Llama 3, Phi 3, Mistral and Gemma, storing each
  conversation in a local SQLite database.


  The "elia" command launches full-screen or inline chat sessions, the "import"
  subcommand loads exported ChatGPT JSON histories, and the "reset" command
  wipes the conversation database.


  The configuration file, written in TOML, defines default models, custom
  themes, API keys and per-model options, and is located via the options screen
  (Ctrl+O) for easy editing.
repository_url: https://github.com/darrenburns/elia
author: darrenburns
license: Apache-2.0
language: Python
installation:
  - method: pipx
    command: pipx install --python 3.11 elia-chat
  - method: uv
    command: uv tool install --python 3.11 elia-chat
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - ai
  - chatgpt
  - claude
  - gemma
  - gpt
  - large-language-models
  - llama
  - llama3
  - llm
  - mistral
  - mistral-ai
  - mixtral
  - ollama
  - ollama-client
  - ollama-interface
  - phi-3
  - python
  - terminal
  - tui
media: https://cli.masoko.net/uploads/elia/media.png
logo: https://cli.masoko.net/uploads/elia/logo.png
updated: '2026-12-29'
repo_stars: 2480
repo_stars_recent: 0
repo_updated: "2024-10-10"
repo_created: "2023-05-04"
repo_release: "1.10.0"
repo_release_date: "2024-09-14"
---
