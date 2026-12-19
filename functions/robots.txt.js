// Cloudflare Pages Function: /robots.txt
// Search engines may index only the production domain; every preview address stays hidden.
const PRODUCTION_HOSTS = new Set(["rareandexclusive.com", "www.rareandexclusive.com"]);

export function onRequest({ request }) {
  const host = new URL(request.url).hostname.toLowerCase();
  const body = PRODUCTION_HOSTS.has(host)
    ? "User-agent: *\nAllow: /\nSitemap: https://www.rareandexclusive.com/sitemap.xml\n"
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
