---
name: oterm
category: AI
short_description: the terminal client for LLMs
description: >-
  oterm is a terminal-based client that talks to Ollama, OpenAI, Anthropic and
  any other provider supported by pydantic-ai, letting users converse with large
  language models without leaving the shell.


  It offers a Textual TUI for interactive chat, automatically selects the
  appropriate provider based on configuration, and exposes commands to switch
  models, view conversation history, and export messages as JSON.


  Installation is performed with a single uvx command, the Python package runs
  on any system with a recent interpreter, and the project is released under the
  MIT license.
repository_url: https://github.com/ggozad/oterm
website: https://ggozad.github.io/oterm/
author: ggozad
license: MIT
language: Python
installation:
  - method: brew
    command: brew install oterm
  - method: pip
    command: pip install oterm
  - method: uv
    command: uvx oterm
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - anthropic
  - chatbot
  - llm
  - mcp
  - ollama
  - openai
  - pydantic-ai
  - python
  - terminal
  - textual
  - tui
media: https://raw.githubusercontent.com/ggozad/oterm/refs/heads/main/docs/img/splash.gif
logo: https://ggozad.github.io/oterm/img/favicon.svg
updated: '2026-12-29'
repo_stars: 2454
repo_stars_recent: 0
repo_updated: "2026-12-20"
repo_created: "2023-10-10"
repo_release: "0.26.1"
repo_release_date: "2026-10-21"
---
