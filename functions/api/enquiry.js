// Cloudflare Pages Function: POST /api/enquiry
// Validates a Rare & Exclusive private-access enquiry and forwards it to the CorpFlowAI intake.
// Secrets come from the Pages project settings: RNE_ENQUIRY_WEBHOOK_URL (required), RNE_ENQUIRY_WEBHOOK_TOKEN (optional).

const MAX = Object.freeze({ name: 120, email: 254, interest: 120, message: 4000, page: 500 });

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function json(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...extra }
  });
}

export async function onRequestPost({ request, env }) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  if (!body || typeof body !== "object") body = {};

  // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
  if (clean(body.website, 200)) return json(200, { ok: true });

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const interest = clean(body.interest, MAX.interest);
  const message = clean(body.message, MAX.message);
  const page = clean(body.page, MAX.page);
  const consent = body.consent === true;

  if (!name || !email || !message || !consent || !validEmail(email)) {
    return json(400, { ok: false, error: "Please complete the required fields." });
  }

  let webhookUrl;
  try {
    webhookUrl = new URL(String(env.RNE_ENQUIRY_WEBHOOK_URL || ""));
  } catch {
    return json(503, { ok: false, error: "Enquiry routing is not yet configured." });
  }
  if (webhookUrl.protocol !== "https:") {
    return json(503, { ok: false, error: "Enquiry routing is not yet configured." });
  }

  const payload = {
    event: "rare_exclusive.private_access_requested",
    occurred_at: new Date().toISOString(),
    source: "rare-exclusive-website",
    contact: { name, email },
    interest,
    message,
    consent: true,
    page
  };

  const headers = { "content-type": "application/json" };
  if (env.RNE_ENQUIRY_WEBHOOK_TOKEN) headers.authorization = `Bearer ${env.RNE_ENQUIRY_WEBHOOK_TOKEN}`;

  try {
    const upstream = await fetch(webhookUrl.toString(), {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000)
    });
    if (!upstream.ok) {
      // Status only: never the token or the buyer's details.
      console.log(`enquiry upstream status ${upstream.status}`);
      return json(502, { ok: false, error: "We could not send your request. Please try again.", upstream_status: upstream.status });
    }
    return json(200, { ok: true });
  } catch (e) {
    const kind = e && e.name === "TimeoutError" ? "timeout" : "fetch_failed";
    console.log(`enquiry upstream ${kind}`);
    return json(502, { ok: false, error: "We could not send your request. Please try again.", upstream_status: kind });
  }
}

export function onRequest() {
  return json(405, { ok: false, error: "Method not allowed" }, { allow: "POST" });
}
