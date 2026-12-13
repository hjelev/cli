---
name: grex
category: Development Tools
short_description: >-
  A command-line tool and Rust library with Python bindings for generating
  regular expressions from user-provided test cases
description: >-
  grex is a Rust command-line tool and library (with Python and WebAssembly/JS
  bindings) that automatically generates a regular expression from user-provided
  test cases.  

  It detects common prefixes and suffixes, repeated substrings ({min,max}
  quantifiers), character classes (\d, \w, \s, and negated variants),
  alternations, optionality, case sensitivity, anchors, and Unicode graphemes.  

  Built to produce a specific starting pattern from examples on the CLI or from
  a file, it also supports non-ASCII escaping, verbose multi-line formatting,
  and terminal syntax highlighting.
repository_url: https://github.com/pemistahl/grex
website: https://pemistahl.github.io/grex-js/
author: pemistahl
license: Apache-2.0
language: Rust
installation:
  - method: pacman
    command: pacman -S grex
  - method: emerge
    command: emerge dev-util/grex
  - method: nix
    command: nix-env -iA grex
  - method: brew
    command: brew install grex
  - method: port
    command: sudo port install grex
  - method: pkg
    command: pkg install grex
  - method: scoop
    command: scoop install grex
  - method: choco
    command: choco install grex
  - method: cargo
    command: cargo install grex
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - cli
  - command-line-tool
  - python
  - python-library
  - regex
  - regex-pattern
  - regexp
  - regular-expression
  - regular-expressions
  - rust
  - rust-cli
  - rust-crate
  - rust-library
  - terminal
  - tool
media: https://raw.githubusercontent.com/pemistahl/grex/main/demo.gif
logo: https://raw.githubusercontent.com/pemistahl/grex/main/logo.png
updated: '2026-11-28'
repo_stars: 8327
repo_stars_recent: 10
repo_updated: "2026-02-27"
repo_created: "2019-10-05"
repo_release: "v1.4.6"
repo_release_date: "2025-11-14"
---
