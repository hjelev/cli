---
name: az2aws
category: DevOps & Cloud
short_description: Sign in to the AWS CLI with Microsoft Entra ID and refresh temporary credentials for named profiles
description: >-
  az2aws is a fork of aws-azure-login for teams that federate directly from
  Microsoft Entra ID to AWS through SAML. Run `az2aws --profile dev --mode gui`
  to sign in with an existing aws-azure-login profile and complete MFA in your
  browser. Run `aws sts get-caller-identity --profile dev` to check the account
  and role. For a new profile, `az2aws --configure --profile dev` can set up
  `credential_process` so the AWS CLI can request fresh credentials. Chrome,
  Edge or Chromium must be installed.
repository_url: https://github.com/kuma0128/az2aws
author: kuma0128
license: MIT
language: TypeScript
installation:
  - method: npm
    command: npm install -g az2aws
platforms:
  - Linux
  - macOS
  - Windows
tags:
  - aws-cli
  - entra-id
  - azure-ad
  - saml
  - sso
  - mfa
media: https://cli.masoko.net/uploads/az2aws/media.png
logo: https://cli.masoko.net/uploads/az2aws/logo.svg
updated: '2026-12-24'
repo_stars: 12
repo_stars_recent: 0
repo_updated: "2027-01-01"
repo_created: "2025-11-06"
repo_release: "v2.2.5"
repo_release_date: "2026-12-28"
---
