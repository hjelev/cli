---
name: ripgrep-all
category: Search
short_description: >-
  rga: ripgrep, but also search in PDFs, E-Books, Office documents, zip, tar.gz,
  etc.
description: >-
  ripgrep-all (rga) is a Rust-based CLI search tool that wraps ripgrep to
  regex-search inside non-plain-text formats like PDFs, e-books, Office
  documents, SQLite databases, archives, and media subtitles.  

  It uses modular adapters (such as poppler, pandoc, ffmpeg, zip, tar, and
  optional tesseract OCR) and recurses into nested archives while passing
  standard flags through to rg.  

  Extracted text is cached locally to speed up repeated searches across large
  collections, and helper binaries like rga-fzf support interactive fuzzy
  workflows.
repository_url: https://github.com/phiresky/ripgrep-all
author: phiresky
license: Other
language: Rust
installation:
  - method: pacman
    command: pacman -S ripgrep-all
  - method: nix
    command: nix-env -iA nixpkgs.ripgrep-all
  - method: brew
    command: brew install rga
  - method: port
    command: sudo port install ripgrep-all
  - method: scoop
    command: scoop install rga
  - method: choco
    command: choco install ripgrep-all
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - grep
  - ripgrep
media: https://raw.githubusercontent.com/phiresky/ripgrep-all/master/doc/rga-fzf.gif
logo: https://avatars.githubusercontent.com/u/2303841?v=4
updated: '2026-11-28'
repo_stars: 9966
repo_stars_recent: 17
repo_updated: "2026-09-17"
repo_created: "2019-06-04"
repo_release: "v0.10.10"
repo_release_date: "2025-11-09"
---
