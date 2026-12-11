---
name: YouPlot
category: Data Processing
short_description: A command line tool that draw plots on the terminal.
description: >-
  Terminal plotting CLI (uplot): Draws barplots, histograms, line charts,
  scatter plots, density plots, and boxplots in the terminal from files or piped
  stdin data.  


  Pipeline-friendly data handling: Parses TSV, CSV, and custom-delimited text
  with column mapping, headers, and stdout pass-through for shell pipelines.  


  Ruby & UnicodePlot: Built in Ruby on top of UnicodePlot under the MIT license,
  with Homebrew, RubyGems, and Nix packaging.
repository_url: https://github.com/red-data-tools/YouPlot
author: red-data-tools
license: MIT
language: Ruby
installation:
  - method: brew
    command: brew install youplot
  - method: gem
    command: gem install youplot
  - method: nix
    command: nix shell nixpkgs#youplot
  - method: other
    command: guix install youplot
platforms:
  - Linux
  - macOS
tags:
  - cli
  - csv
  - ruby
  - terminal
  - tsv
  - tui
  - visualization
media: https://cli.masoko.net/uploads/youplot/media.png
logo: https://raw.githubusercontent.com/red-data-tools/YouPlot/main/logo.svg
updated: '2026-12-10'
repo_stars: 4882
repo_stars_recent: 0
repo_updated: "2026-10-24"
repo_created: "2020-07-28"
repo_release: "v0.5.0"
repo_release_date: "2026-05-24"
---
