// Cloudflare Pages Function: GET /api/health
export function onRequest({ env }) {
  return new Response(
    JSON.stringify({
      ok: true,
      service: "rare-exclusive-web",
      host: "cloudflare-pages",
      enquiryConfigured: Boolean(env.RNE_ENQUIRY_WEBHOOK_URL)
    }),
    { headers: { "content-type": "application/json", "cache-control": "no-store" } }
  );
}
