# Rare & Exclusive — Connecting rareandexclusive.com

The domain is registered at Spaceship and stays in Jan's ownership (BESPOKE HOMES LTD). We never take ownership.

## Already done on our side
- rareandexclusive.com and www.rareandexclusive.com are added to the Cloudflare Pages project as custom domains.
  They wait in "pending" until the DNS records below exist.

## What Jan (or his domain manager) does at Spaceship
1. Sign in to Spaceship → Domain Manager → rareandexclusive.com → Advanced DNS.
2. Add the records Cloudflare shows for the project:
   - `CNAME` `www` → `<project>.pages.dev`
   - for the bare domain, the record Cloudflare's custom-domain screen shows (CNAME flattening or the given target).
3. Do not touch existing MX or TXT records (email).
4. Within an hour Cloudflare issues the certificate and the site is live.

## Email
jan@rareandexclusive.com is not active. The site does not show it; enquiries arrive through the form and are emailed to Jan.
