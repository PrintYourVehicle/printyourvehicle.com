# Analytics

Analytics is optional. Without configuration the site loads no analytics script and sends nothing.

## Enable

| Name                       | Kind                | Where                                                                                                         |
| -------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_GA_MEASUREMENT_ID` | public variable     | `.env` locally, build environment variable for deploys (e.g. `G-XXXXXXXXXX`)                                  |
| `GA_API_SECRET`            | secret, server only | `wrangler secret put GA_API_SECRET`, or the Cloudflare dashboard (Workers > Settings > Variables and Secrets) |

Create the API secret in GA4 under Admin > Data streams > your stream > Measurement Protocol API secrets.

Pages are rendered by the Worker at request time, so both values are read from the runtime environment. Changing them needs a redeploy or a dashboard variable change, not a rebuild. Only the prerendered endpoints (sitemap, llms files, catalog) are fixed at build time.

## Disable (forks)

Leave both variables unset. The client script is not injected, `track()` in `src/lib/analytics.ts` does nothing, and the server helper in `src/lib/server/analytics.ts` returns early. To also drop the footer link, delete `src/routes/privacy`.

## Events

Client events use gtag. `page_view` is sent manually (`send_page_view` is false) on first load and on every SvelteKit navigation.

| Event                           | Source | Parameters                                           |
| ------------------------------- | ------ | ---------------------------------------------------- |
| `page_view`                     | client | `page_path`, `page_title`, `page_location`           |
| `model_download_click`          | client | `mesh_id`, `make`, `file_type`                       |
| `research_notice_confirm`       | client | `mesh_id`, `file_type`                               |
| `ready_to_print_download_click` | client | `model_id`, `file_type`                              |
| `outbound_click`                | client | `link_url`, `link_domain`                            |
| `discord_join`                  | client | `link_url`                                           |
| `github_click`                  | client | `link_url`                                           |
| `search`                        | client | `search_term`, `results` (debounced 1 s)             |
| `filter_use`                    | client | `filter` (`brand` or `type`), `selected` (debounced) |
| `error_page`                    | client | `status`, `page_path`                                |
| `download_started`              | server | see below                                            |

Outbound, Discord and GitHub clicks come from one delegated click listener in `src/routes/+layout.svelte`, so new external links are tracked automatically.

### `download_started` (server)

Sent from `/api/download/mesh/[id]` and `/api/download/ready-to-print/[model]` through the GA4 Measurement Protocol, after the file is found and the rate limit passed. It runs inside `waitUntil`, is never awaited, and errors are ignored.

Parameters: `download_type` (`mesh` or `ready_to_print`), `model_id`, `make`, `model_name`, `file_type`, `page_location`, `page_path`, `page_title`, `file_name`, `link_url`, `country`, `region`, `city`, `continent`, `timezone`, `asn`. Location also goes in the Measurement Protocol `user_location` field.

`client_id` is the visitor's `_ga` cookie id when present, otherwise a random UUID per request. The IP address is never sent and never hashed.

## GA4 custom dimensions

Event parameters appear in reports only after registration. In GA4 go to Admin > Custom definitions > Create custom dimension, scope Event, and add one per parameter you want to report on: `download_type`, `model_id`, `make`, `model_name`, `file_type`, `file_name`, `link_url`, `mesh_id`, `country`, `region`, `city`, `continent`, `timezone`, `asn`, `link_domain`, `search_term`. Data takes up to 24 hours to show up.

## Privacy

- GA4 sets cookies, so GDPR and ePrivacy rules may require consent before loading it for visitors in the EU/UK. This project ships no consent banner. If you serve those regions, add one and only call the gtag snippet after consent.
- GA4 does not log or store IP addresses. The server events never include one.
- Location in `download_started` comes from Cloudflare's `request.cf` (country, region, city, timezone, ASN). It is coarse and approximate.
- The `_ga` cookie id, when reused, links server events to the same browser session. Without it each event has a random id.
- `/privacy` describes this to visitors and adapts to whether GA is configured.
