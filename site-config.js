const productionHosts = new Set(["rareandexclusive.com", "www.rareandexclusive.com"]);
const host = window.location.hostname.toLowerCase();
const isProductionHost = productionHosts.has(host);

window.RNE_CONFIG = Object.freeze({
  // The old GitHub Pages approval copy never sends enquiries. Production and the Cloudflare preview do.
  reviewMode: host.endsWith("github.io"),
  enquiryEndpoint: "/api/enquiry",
  release: isProductionHost ? "production-v1" : "preview-v1",
  analyticsEnabled: false
});
