---
name: euporie
category: Development Tools
short_description: Jupyter notebooks in the terminal
description: >-
  euporie is a terminal-based interactive computing environment that connects to
  Jupyter kernels, enabling full notebook editing and execution without leaving
  a console-only session.


  The notebook editor renders rich kernel output such as markdown, tables,
  images (sixel/kitty/iterm), and LaTeX, while the console can be converted into
  a notebook, and micro/Vim/Emacs-style key-bindings provide familiar
  navigation.


  Its modular package design, built on prompt_toolkit and a shared core,
  requires Python 3.10+ and runs on Linux, Windows, and macOS, allowing
  selective installation of console, notebook, preview, or hub components.
repository_url: https://github.com/joouha/euporie
website: https://euporie.readthedocs.io
author: joouha
license: MIT
language: Python
installation:
  - method: uv
    command: uv tool install euporie
  - method: pipx
    command: pipx install euporie
  - method: pip
    command: python -m pip install --user euporie
platforms:
  - Linux
  - MacOS
  - Windows
tags:
  - euporie
  - ipynb
  - ipython
  - ipython-notebook
  - jupyter
  - jupyter-notebook
  - kitty
  - prompt-toolkit
  - python
  - sixel
  - terminal
  - terminal-graphics
  - tui
  - vim
media: https://cli.masoko.net/uploads/euporie/media.png
logo: https://cli.masoko.net/uploads/euporie/logo.svg
updated: '2026-12-27'
repo_stars: 2734
repo_stars_recent: 0
repo_updated: "2026-11-30"
repo_created: "2021-05-08"
repo_release: "v2.10.4"
repo_release_date: "2026-02-23"
---
