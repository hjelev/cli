---
name: qsv
category: Data Processing
short_description: Blazing-fast, Neuro-symbolic Data-Wrangling toolkit
description: >-
  qsv is a neuro-symbolic data-wrangling toolkit that operates on CSV, TSV,
  JSONL, Parquet, Excel and other tabular formats, replacing ad-hoc scripts with
  composable, high-performance commands.


  The apply command performs column-wise string, date, math and NLP
  transformations, joinp executes multithreaded Polars-based joins on datasets
  larger than RAM, and lens provides an interactive, searchable table view.


  Its architecture relies on a fast Polars engine, optional BLAKE3-hashed
  indexing for constant-time random access, and a Luau-based DSL for custom
  pipelines, all configurable via environment variables and feature flags.
repository_url: https://github.com/dathere/qsv
website: https://qsv.dathere.com
author: dathere
license: Other
language: Rust
installation:
  - method: pacman
    command: pacman -S qsv
  - method: brew
    command: brew install qsv
  - method: port
    command: sudo port install qsv
  - method: scoop
    command: scoop install qsv
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - ai
  - ckan
  - csv
  - data-engineering
  - data-wrangling
  - dcat
  - excel
  - fair-data
  - fairification
  - geocode
  - luau
  - metadata
  - neuro-symbolic
  - opendata
  - polars
  - sql
  - statistics
  - stats-sighting
  - timeseries
  - visualization
media: https://qsv.dathere.com/img/qsv-web-demo.gif
logo: https://qsv.dathere.com/favicon.ico
updated: '2026-12-11'
repo_stars: 3941
repo_stars_recent: 11
repo_updated: "2026-12-31"
repo_created: "2020-12-11"
repo_release: "30.0.0"
repo_release_date: "2026-11-30"
---
