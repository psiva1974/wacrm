# wacrm website widget

Adds a chat bubble to your website. Visitors send their WhatsApp number
and a message; it lands in wacrm as a contact and conversation.

## Setup

1. **Create an API key** in wacrm: Settings → API keys → New. Grant only
   `contacts:write` and `messages:send`. Copy it once.
2. **Add a proxy route** to your backend (see `proxy-example.mjs`). Set env vars:
   `WACRM_BASE_URL`, `WACRM_API_KEY`. Never put the key in browser code.
3. **Host `wacrm-widget.js`** next to your site, then add to each page:
   ```html
   <script src="/wacrm-widget.js"
           data-endpoint="/api/wacrm/lead"
           data-title="Chat with us"
           data-color="#7c3aed"></script>
   ```

## Limits to know

- **24-hour window.** WhatsApp only lets you send free-form text within 24h
  of the customer's last message. A first message from the widget may fail
  with a Meta error. Fix: send an approved template for first contact, or
  ask visitors to message you on WhatsApp first.
- **Rate limit.** The API allows 120 requests/minute per key. Add rate
  limiting in your proxy for public traffic (the widget is open to anyone).
- **Phone validation** is basic. Ask for the number with country code.
- **Not a live chat.** Replies happen in the wacrm inbox and on WhatsApp.
