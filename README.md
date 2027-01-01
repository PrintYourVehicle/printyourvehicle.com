# Print Your Vehicle

Free 3D vehicle meshes and ready-to-print models, plus research notes on printing full-scale cars.
The site is a catalog and download service. Model files live in Cloudflare R2, and only their keys
are stored in git.

Live site: [printyourvehicle.com](https://printyourvehicle.com)

**Stack:** SvelteKit 2, Svelte 5, TypeScript, Tailwind CSS 4, shadcn-svelte, Cloudflare Workers and R2.
Optional Google Analytics 4, see [docs/analytics.md](docs/analytics.md).

## Quick start

Requires Node.js 22 or newer and [pnpm](https://pnpm.io) 10.

```sh
pnpm install
cp .env.example .env
pnpm dev
```

The site runs without R2 access. Mesh and ready-to-print downloads go through the Worker and need the
`R2_BUCKET` binding, which `pnpm preview` provides after a build.

## Scripts

| Command              | What it does                |
| -------------------- | --------------------------- |
| `pnpm dev`           | Start the dev server        |
| `pnpm build`         | Production build            |
| `pnpm preview`       | Preview the build locally   |
| `pnpm check`         | Type and Svelte checks      |
| `pnpm lint`          | Prettier check and ESLint   |
| `pnpm format`        | Format with Prettier        |
| `pnpm validate:data` | Validate `cars_merged.json` |
| `pnpm og:generate`   | Generate Open Graph images  |

## Environment variables

Set them in `.env` locally. On Cloudflare, set the `PUBLIC_*` values both as Workers Builds build
variables and in `vars` in `wrangler.jsonc`.

| Variable                   | Required | Description                                                                              |
| -------------------------- | -------- | ---------------------------------------------------------------------------------------- |
| `PUBLIC_ASSET_BASE_URL`    | yes      | Public base URL of the R2 bucket. Default `https://assets.printyourvehicle.com`.         |
| `PUBLIC_SITE_URL`          | no       | Canonical origin for links, sitemap and JSON-LD. Default `https://printyourvehicle.com`. |
| `PUBLIC_CONTACT_EMAIL`     | no       | Public contact address. No mailto links are shown when unset.                            |
| `PUBLIC_GA_MEASUREMENT_ID` | no       | GA4 measurement id. Analytics is off when unset.                                         |
| `GA_API_SECRET`            | no       | Server-only secret for download events. Set as a Cloudflare secret, never in git.        |

## Deploying

The site deploys to Cloudflare Workers through Workers Builds (`pnpm run build`, then
`npx wrangler deploy`). Forks copy `wrangler.example.jsonc` to `wrangler.jsonc` and set their own worker
and bucket names. Bucket layout, custom domains and other setup steps are in
[docs/cloudflare-runbook.md](docs/cloudflare-runbook.md).

## Releases

Each successful production deploy from `main` creates a dated GitHub Release (`vYYYY.MM.DD`) and a
`production` deployment entry (see `.github/workflows/release.yml`).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). AI assistants and anyone new to the code should start with
[AGENTS.md](AGENTS.md). Please follow the [Code of Conduct](CODE_OF_CONDUCT.md) and
report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).

## License

Copyright (C) 2026 PrintYourVehicle.com ([github.com/PrintYourVehicle](https://github.com/PrintYourVehicle))

The source code is licensed under the [GNU AGPL-3.0](LICENSE) (AGPL-3.0-only). Any modified version,
including one run as a network service, must also be released as open source under the same license.

Attribution is required. Forks and deployments must keep the notice in [NOTICE](NOTICE) and credit
PrintYourVehicle.com with a link to [printyourvehicle.com](https://printyourvehicle.com) or
[github.com/PrintYourVehicle](https://github.com/PrintYourVehicle).

Models, images, guides and research are always free for individuals and builders, for personal use. Other sites,
directories and businesses need permission or a partnership first, also for the name and logos. See [LICENSES.md](LICENSES.md).
