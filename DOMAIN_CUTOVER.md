# Rare & Exclusive — Connecting rareandexclusive.com

The domain is registered at Spaceship and stays in Jan's ownership (BESPOKE HOMES LTD). We never take ownership.

## Already done on our side (19 Dec 2026)
- Cloudflare Pages project `rare-exclusive` serves the site at https://rare-exclusive.pages.dev.
- `www.rareandexclusive.com` is added as a custom domain and waits in "pending" until the CNAME below exists.
- The bare domain cannot be attached while its DNS stays at Spaceship (Cloudflare requires its own DNS for an apex),
  so it redirects to www at Spaceship instead.

## What Jan (or his domain manager) does at Spaceship
1. Domain Manager → rareandexclusive.com → DNS records.
2. Add `CNAME` `www` → `rare-exclusive.pages.dev`.
3. Add a permanent (301) URL redirect from `rareandexclusive.com` to `https://www.rareandexclusive.com`.
4. Leave existing MX and TXT records alone (email).
5. Within an hour Cloudflare issues the certificate and the site is live. Then: Cloudflare → rare-exclusive → Custom domains → Check DNS records.

## Email
jan@rareandexclusive.com is not active. The site does not show it; enquiries arrive through the form and are emailed to Jan.
