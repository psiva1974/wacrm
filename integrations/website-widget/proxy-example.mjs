// Example server proxy (Node 18+, Express-style or any framework).
// Holds the wacrm API key; the browser widget only calls this route.
//
// Env:
//   WACRM_BASE_URL   https://your-crm.example.com
//   WACRM_API_KEY    wacrm_live_... (scopes: contacts:write, messages:send)
//   WIDGET_ORIGIN    https://www.yoursite.com  (CORS, only if widget is on another origin)

const BASE = process.env.WACRM_BASE_URL;
const KEY = process.env.WACRM_API_KEY;
const PHONE_RE = /^\+[0-9][0-9\s\-()]{6,}$/;

async function wacrm(path, body) {
  const res = await fetch(`${BASE}/api/v1${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error?.message || `wacrm ${res.status}`);
  return json.data;
}

// Call this from your route handler: POST /api/wacrm/lead
export async function handleLead(reqBody) {
  const { name, phone, message, page } = reqBody || {};
  if (typeof phone !== "string" || !PHONE_RE.test(phone.trim()))
    return { status: 400, body: { error: "Invalid phone" } };
  if (typeof message !== "string" || !message.trim() || message.length > 1000)
    return { status: 400, body: { error: "Invalid message" } };

  // Create or update the contact so it appears in the CRM.
  await wacrm("/contacts", { phone: phone.trim(), ...(name ? { name: name.slice(0, 80) } : {}) }).catch(() => {});

  // Send the message. Free-form text only delivers inside WhatsApp's 24h
  // customer-service window; for a first contact, use an approved template.
  const data = await wacrm("/messages", {
    to: phone.trim(),
    type: "text",
    text: `[Website${page ? " " + String(page).slice(0, 200) : ""}] ${message.trim()}`,
    ...(name ? { name: name.slice(0, 80) } : {}),
  });
  return { status: 201, body: { ok: true, conversation_id: data.conversation_id } };
}
