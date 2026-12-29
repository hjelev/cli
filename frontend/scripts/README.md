# Scripts

## sync-github-stats.ts

Fetches each listing's repo stats (stars, last-push date, creation date, latest release) from GitHub or Codeberg and writes them into that listing's `repo_*` frontmatter fields. Runs daily via `.github/workflows/sync-github-stats.yml`, which commits any changes automatically.

```bash
GITHUB_TOKEN=... npx tsx scripts/sync-github-stats.ts
GITHUB_TOKEN=... npx tsx scripts/sync-github-stats.ts --new-only   # only listings with no repo_stars yet
```

`.github/workflows/update-readme.yml` also runs it with `--new-only` on every push to `master` that touches a listing, so newly merged submissions get their stats (and a redeploy) right away instead of waiting for the nightly run. `repo_stars_recent` is left to the nightly run.

## sync-github-tags.ts

Fetches each listing's GitHub repo topics and merges them into that listing's `tags` field (existing tags are kept; only new topics are appended). Manual/local-only — no workflow runs this.

Run locally from `frontend/`:

```bash
npx tsx scripts/sync-github-tags.ts --dry-run   # preview changes, writes nothing
npx tsx scripts/sync-github-tags.ts             # apply changes
```

**Auth:** uses `GITHUB_TOKEN` if set in the environment, otherwise falls back to `gh auth token` (requires `gh auth login` to have been run once).

After running, review the diff in `src/content/tools/` and commit if it looks right.

## generate-readme.ts

Regenerates the tool table between the `<!-- TOOLS:START -->`/`<!-- TOOLS:END -->` markers in the repo root `README.md`, and syncs the tools-count badge. Runs via `.github/workflows/update-readme.yml` (after the `--new-only` stats sync) on every push to `master` that touches `src/content/tools/**`.

## validate-submission.ts

CI check for PRs: validates changed tool/category `.md` files against the zod schema (`src/lib/schema.ts`) and checks that `repository_url`/`website`/`media`/`logo` links are reachable. Runs via `.github/workflows/validate-pr.yml`, invoked with `BASE_SHA`/`HEAD_SHA` env vars.

## check-guide-coverage.ts

Reports tools that appear in no alternative or collection in `src/lib/guides.ts`, tools missing from a collection that claims to cover a whole category (`COMPLETE_COLLECTIONS`), and guides with duplicate ids or fewer than 3 tools. Runs non-blocking in `.github/workflows/validate-pr.yml`, where each problem becomes a PR warning annotation.

```bash
npx tsx scripts/check-guide-coverage.ts           # report, always exit 0
npx tsx scripts/check-guide-coverage.ts --strict  # exit 1 on any problem
```

## clean-orphan-uploads.ts

Finds files in `public/uploads/` that nothing in `src/` references any more (an edit swapped an uploaded logo/media for a URL, a re-upload changed the extension, or the listing was removed — the edit flow never deletes old uploads). Runs via `.github/workflows/clean-orphan-uploads.yml` on every push to `master` touching tools or uploads, deleting orphans and committing the removal.

```bash
npx tsx scripts/clean-orphan-uploads.ts           # list orphans, exit 1 if any
npx tsx scripts/clean-orphan-uploads.ts --delete  # remove them (and empty slug folders)
```

## check-images.ts

Finds broken images on the site: checks every listing's `logo` and `media`. Uploads (`/uploads/...`) must exist in `public/uploads/`. Remote URLs must return 2xx with an `image/*` (or `video/*`) Content-Type, so links to HTML pages such as `github.com/.../blob/...` are flagged too. asciinema recordings must exist, and YouTube videos must still be available. Manual/local-only, and exits 1 if anything is broken.

```bash
npx tsx scripts/check-images.ts             # all listings (~2 min)
npx tsx scripts/check-images.ts ttt bat     # only these slugs
npx tsx scripts/check-images.ts --live      # also fetch uploads from the deployed site
npx tsx scripts/check-images.ts --json      # machine-readable output
```

## generate-posters.ts

For every listing whose remote `media` image is over 1 MB, saves a small still to `public/posters/<slug>.webp` and records it in `src/data/media-posters.json`. The tool page shows the still and loads the original only on click. A listing without a poster, or whose `media` URL changed since, loads the original directly. Manual/local-only: run it after adding listings and commit the result.

```bash
npx tsx scripts/generate-posters.ts          # new or changed media only
npx tsx scripts/generate-posters.ts jnv bat  # only these slugs
npx tsx scripts/generate-posters.ts --force  # redo existing posters too
```

## lib/

Shared helpers used by the scripts above:

- `lib/github.ts` — `parseRepoUrl()` (GitHub/Codeberg URL parsing) and `fetchWithRetry()` (retries on 403/429/5xx, honoring `Retry-After`/rate-limit headers).
- `lib/frontmatter.ts` — in-place frontmatter field rewriting that avoids a full YAML round-trip, keeping diffs limited to the fields actually changed.
- `lib/util.ts` — generic `chunk()` for batching.
- `lib/load-tool.ts` — reads and schema-validates a single tool/category `.md` file; `loadAllTools()` loads every tool with its id.
- `lib/thin-listings.ts` — not CI/cron; imported directly by `astro.config.mjs` at build time.
- `lib/sitemap-lastmod.ts` — not CI/cron; imported by `astro.config.mjs` to set sitemap `<lastmod>` from tools' `updated` dates.
