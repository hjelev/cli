---
name: Biblio
category: Notes & Documents
short_description: Search for EPUB and PDF ebooks by title, author, or ISBN in the terminal.
description: >-
  Biblio searches the live Anna's Archive catalogue and tries available LibGen
  and IPFS copies without a membership key. If a selected copy is unavailable,
  Biblio can try another file with the same ISBN and preserve the format when
  known. It verifies the file checksum before saving and keeps existing files
  intact. The README shows a public-domain EPUB example.
repository_url: https://github.com/thomasetienne/biblio
author: thomasetienne
license: MIT
language: Python
installation:
  - method: uv
    command: uv tool install "https://github.com/thomasetienne/biblio/releases/download/v0.3.1/biblio_cli-0.3.1-py3-none-any.whl?download=1"
platforms:
  - Linux
  - macOS
tags:
  - annas-archive
  - cli
  - ebooks
  - epub
  - isbn
  - pdf
media: https://raw.githubusercontent.com/thomasetienne/biblio/main/docs/terminal-demo.png
updated: '2026-12-06'
---
