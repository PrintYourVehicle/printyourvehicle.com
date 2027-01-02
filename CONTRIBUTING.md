# Contributing

Thanks for helping. Code, models, research and docs are all welcome.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md). Contributed code is
licensed under the [GNU AGPL-3.0](LICENSE) and contributed models and content are published
under the Print Your Vehicle License (free for personal use), see [LICENSES.md](LICENSES.md).

## Setup

Requires Node.js 22 or newer and [pnpm](https://pnpm.io).

```sh
pnpm install
cp .env.example .env   # optional, see the README for variables
pnpm dev
```

## Before opening a pull request

```sh
pnpm format
pnpm check
pnpm lint
pnpm validate:data
pnpm build
```

CI runs the same checks. Keep pull requests small and focused, and describe what changed and why.

## Commit messages

Use a short type prefix: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`.

## Conventions

- Svelte 5 with runes, Tailwind 4, shadcn-svelte components in `src/lib/components/ui`.
- Import from `$lib/...` or `@/...`.
- Never hardcode the site origin or the asset host. Use `config` and `assetUrl()` from `src/lib/config.ts`.
- Do not commit secrets, `.env` files, or model files. Models live in R2, only keys live in git.
- Do not change bucket names or bindings in `wrangler.jsonc`. Fork users copy `wrangler.example.jsonc`.
- Write plain text. No em dashes in docs or UI copy.

See [AGENTS.md](AGENTS.md) for the same rules in more detail.

## Adding or fixing a model

Open a "Model request" issue first, or follow the steps below.

Mesh model:

1. Upload the files to R2 using this layout:

   ```text
   <MODEL_ID>/<MODEL_ID>.blend
   <MODEL_ID>/<MODEL_ID>_body.blend
   <MODEL_ID>/<MODEL_ID>_interior.blend
   <MODEL_ID>/gallery/<MODEL_ID>_front.png   (also _rear, _body_front, _body_rear, _interior_front, _interior_rear)
   ```

2. Add a row to `src/lib/assets/data/cars_list.csv` and the files and sizes to `site_index.json`.
3. Run `node scripts/merge-data.js` and `pnpm validate:data`.

Ready-to-print release:

1. Upload the zip and gallery under `ready-to-print/<id>/` (`<id>.zip` and `gallery/...`).
2. Add a definition in `src/lib/data/printable-models.ts` and the page to the sitemap.

The catalog in git stores keys only. `assetUrl(key)` in `src/lib/config.ts` turns a key into a URL.
Only submit models you have the right to share, and note the source. See the terms in [LICENSES.md](LICENSES.md).

## Reporting problems

Bugs and ideas go in GitHub issues. Security problems go through private vulnerability
reporting, see [SECURITY.md](SECURITY.md).
