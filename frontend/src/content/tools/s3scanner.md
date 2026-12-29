---
name: S3Scanner
category: Security
short_description: Scan for misconfigured S3 buckets across S3-compatible APIs!
description: >-
  S3Scanner is a command-line utility that probes S3-compatible storage services
  such as AWS, GCP, DigitalOcean, and custom endpoints to discover buckets with
  open or misconfigured permissions.


  The tool offers multi-threaded scanning, optional object enumeration, and the
  ability to persist findings to a PostgreSQL database or publish bucket names
  via RabbitMQ for large-scale automation.


  Configuration is driven by a YAML file searched in standard locations,
  supports Docker deployment, and integrates with Gorm for automatic schema
  migration when storing results.
repository_url: https://github.com/sa7mon/S3Scanner
website: https://github.com/sa7mon/S3Scanner/discussions/135
author: sa7mon
license: MIT
language: Go
installation:
  - method: pacman
    command: pacman -S s3scanner
  - method: brew
    command: brew install s3scanner
  - method: winget
    command: winget install s3scanner
  - method: go
    command: go install -v github.com/sa7mon/s3scanner@latest
  - method: eget
    command: eget sa7mon/s3scanner
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - aws
  - bugbounty
  - gcp
  - infosec
  - s3
  - s3scanner
media: https://cli.masoko.net/uploads/s3scanner/media.png
logo: https://avatars.githubusercontent.com/u/3712226?v=4
updated: '2026-12-14'
repo_stars: 3201
repo_stars_recent: 11
repo_updated: "2026-12-26"
repo_created: "2017-06-19"
repo_release: "v3.1.1"
repo_release_date: "2024-09-17"
---
