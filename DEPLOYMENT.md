# Rare & Exclusive — Deployment (Cloudflare Pages)

Moved from Vercel to Cloudflare Pages on 19 Dec 2026 (Anton's decision: lower hosting cost).

## Hosting
- Cloudflare Pages project linked to this repo, branch `main`. No build step; the output directory is the repo root.
- Server code lives in `functions/`:
  - `functions/api/enquiry.js` — POST /api/enquiry: validates the form and forwards it to the CorpFlowAI intake.
  - `functions/api/health.js` — GET /api/health: shows whether enquiry routing is configured.
  - `functions/robots.txt.js` — lets search engines in only on rareandexclusive.com.
- `_headers` adds security headers everywhere and `noindex` on every `*.pages.dev` address.
- `_redirects` sends the old approval pages to the home page.
- `api/` and `vercel.json` belong to the old Vercel project and are kept until that project is removed.

## Settings (Cloudflare Pages → Settings → Variables and Secrets, Production)
- `RNE_ENQUIRY_WEBHOOK_URL` — the CorpFlowAI intake address (`https://core.corpflowai.com/api/intake/rare-exclusive`).
- `RNE_ENQUIRY_WEBHOOK_TOKEN` — the shared intake secret (held in Infisical; entered by Anton, never committed).

## How a release works
1. A merged change on `main` deploys automatically to the Pages production address (`*.pages.dev`).
2. Check `/api/health` shows `enquiryConfigured: true`, then send one test enquiry.
3. The site goes public on rareandexclusive.com when Jan points his domain at the project (see `DOMAIN_CUTOVER.md`).
   No code change is needed: the same build serves the domain.

## Analytics
None. No advertising or tracking cookies.
