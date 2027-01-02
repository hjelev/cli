---
name: miller
category: Data Processing
short_description: >-
  Miller is like awk, sed, cut, join, and sort for name-indexed data such as
  CSV, TSV, and tabular JSON
description: >-
  Miller (mlr) is a command-line data processing tool in Go that acts like awk,
  sed, cut, join, and sort for structured name-indexed formats such as CSV, TSV,
  JSON, JSON Lines, and YAML.  

  It supports streaming aggregations, filtering, joins, reshaping, math and
  string functions, and lossless conversion between formats while preserving
  field names and types.  

  Built for fast terminal pipelines, it handles large files cleanly and lets you
  run custom data transformations directly from the command line or via reusable
  scripts.
repository_url: https://github.com/johnkerl/miller
website: https://miller.readthedocs.io
author: johnkerl
license: Other
language: Go
installation:
  - method: apt
    command: sudo apt get install miller
  - method: emerge
    command: emerge --ask sys-apps/miller
  - method: apk
    command: apk add miller
  - method: yum
    command: yum install miller
  - method: brew
    command: brew install miller
  - method: port
    command: port install miller
  - method: scoop
    command: scoop install miller
  - method: choco
    command: choco install miller
  - method: winget
    command: winget install Miller.Miller
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - command-line
  - command-line-tools
  - csv
  - csv-format
  - data-cleaning
  - data-processing
  - data-reduction
  - data-regression
  - devops
  - devops-tools
  - json
  - json-data
  - miller
  - statistical-analysis
  - statistics
  - streaming-algorithms
  - streaming-data
  - tabular-data
  - tsv
  - unix-toolkit
media: https://miller.readthedocs.io/en/6.23.0/coverart/cover-combined.png
logo: https://miller.readthedocs.io/en/6.23.0/images/favicon.png
updated: '2026-11-28'
repo_stars: 10085
repo_stars_recent: 10
repo_updated: "2027-01-02"
repo_created: "2015-05-03"
repo_release: "v6.25.0"
repo_release_date: "2026-12-21"
---
