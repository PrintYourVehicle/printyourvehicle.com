# Security policy

## Reporting a vulnerability

Please do not open a public issue for security problems.

Use GitHub private vulnerability reporting: open the **Security** tab of this repository and
choose **Report a vulnerability**. If that option is not visible, open a discussion asking for
a private channel without including any details.

Include the affected URL or file, steps to reproduce, and the impact you see. We aim to
acknowledge reports within a week and to fix confirmed issues as soon as we can.

## Scope

In scope: the website code in this repository, the download API routes (`/api/download/*`),
and the deployment configuration it ships with.

Out of scope: denial of service by volume, findings that need a compromised device, and issues
in third-party services such as Cloudflare or Google Analytics. Report those to the vendor.

## Secrets

This repository must never contain secrets. `GA_API_SECRET` and any other secret belong in
Cloudflare variables and secrets or a local `.env` that is git-ignored. If you find a secret
in the repository or its history, report it privately as above.
