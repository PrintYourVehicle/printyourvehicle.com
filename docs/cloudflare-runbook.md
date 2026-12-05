# Cloudflare and GitHub runbook (owner steps)

**None of the steps below have been done.** They need the owner's Cloudflare and GitHub accounts and
must be done manually in the dashboards. The repository changes only prepare for them.

Do these in order before making the repository public.

## 1. Scan history for secrets (before going public)

Run both tools on a full clone. Rotate anything they find, then decide whether to rewrite history.

```sh
# gitleaks
gitleaks detect --source . --log-opts="--all" --redact -v

# trufflehog
trufflehog git file://. --only-verified
```

Also check the `.agents/` folder and any `.env` files that were ever committed.

## 2. R2 custom domain and caching

1. Cloudflare dashboard, R2, your bucket, Settings, Custom Domains, add `assets.printyourvehicle.com`.
   The zone must be on Cloudflare.
2. Add a cache rule for `assets.printyourvehicle.com`: eligible for cache, Edge TTL 1 month, Browser TTL 1 day.
3. After the domain works, set `PUBLIC_ASSET_BASE_URL=https://assets.printyourvehicle.com` and redeploy.
4. Then disable public access on the `r2.dev` subdomain (bucket Settings, Public Development URL, Disable).

## 3. Workers Builds

1. Workers & Pages, the Worker, Settings, Builds, connect the GitHub repository `PrintYourVehicle/printyourvehicle.com` and production branch `main`.
2. Build command `pnpm build`, deploy command `npx wrangler deploy`.
3. Runtime values: `PUBLIC_ASSET_BASE_URL`, `PUBLIC_SITE_URL`, `PUBLIC_GA_MEASUREMENT_ID` (and optionally `PUBLIC_CONTACT_EMAIL`) come from `vars` in `wrangler.jsonc`. Do not set them as plain-text variables in the dashboard, because `wrangler deploy` overwrites them. SSR pages read these at runtime.
4. Build variables: also set the same values in Settings, Builds, Variables, for each build trigger. The prerendered `sitemap.xml`, `llms-full.txt` and `api/models.json` bake the values in at build time. A missing `PUBLIC_SITE_URL` silently produces `printyourvehicle.com` URLs.
5. After a successful build, `.github/workflows/release.yml` waits for the `Workers Builds: website` check on the commit, then records a `production` deployment and creates a dated GitHub Release. Rename the check in that workflow if the Worker name changes.

## 4. Analytics secret

Workers, Settings, Variables and Secrets, add the secret `GA_API_SECRET` (secrets are kept across deploys), or run `wrangler secret put GA_API_SECRET`.
Create the value in GA4 under Measurement Protocol API secrets. See [analytics.md](analytics.md).

## 5. Rate limiting for downloads

The in-app limiter in `src/lib/server/rate-limit.ts` is per isolate and only best effort. Add a WAF rule:

1. Security, WAF, Rate limiting rules, create a rule.
2. Expression: URI Path starts with `/api/download/`.
3. Characteristics: IP. Example: 20 requests per 10 minutes. Action: Block for 10 minutes.

## 6. Hotlink protection

For `assets.printyourvehicle.com`, enable Scrape Shield, Hotlink Protection, or add a WAF custom rule that
blocks requests whose `Referer` is set and does not contain `printyourvehicle.com`. Allow empty referrers
so direct downloads still work.

## 7. Bots and AI crawlers

Security, Bots: review Bot Fight Mode and AI Scrapers and Crawlers settings. The site welcomes AI agents on
`/llms.txt`, `/llms-full.txt` and `/api/models.json` (see `static/robots.txt`). Block heavy crawling of
`/api/download/*` and the asset host if bandwidth becomes a problem.

## 8. R2 CORS (only if needed)

Only needed if browsers fetch asset files cross-origin from another origin. Bucket Settings, CORS policy,
allow `GET` and `HEAD` from `https://printyourvehicle.com`.

## 9. GitHub repository settings

1. Settings, Branches, add a rule for `main`: require a pull request and require the `Check, lint, build` status check from CI.
2. Settings, Code security: enable Dependabot alerts and security updates, secret scanning and push protection.
3. Settings, Code security: enable private vulnerability reporting (used by `SECURITY.md`).
4. Settings, General: enable Discussions (linked from the issue template chooser).
5. Check that `@PrintYourVehicle` in `.github/CODEOWNERS` is a real organization or team with write access.
