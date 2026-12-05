/*
 * wacrm website widget — drop-in lead / chat capture.
 *
 *   <script src="/wacrm-widget.js"
 *           data-endpoint="/api/wacrm/lead"
 *           data-title="Chat with us"
 *           data-color="#7c3aed"></script>
 *
 * The browser never sees a wacrm API key. It posts to YOUR proxy
 * (data-endpoint), which holds the key and calls wacrm. See README.md.
 */
(function () {
  if (window.__wacrmWidgetLoaded) return;
  window.__wacrmWidgetLoaded = true;

  var script = document.currentScript;
  var endpoint = script.getAttribute("data-endpoint") || "/api/wacrm/lead";
  var title = script.getAttribute("data-title") || "Chat with us";
  var color = script.getAttribute("data-color") || "#7c3aed";

  var css =
    ".wacrm-btn{position:fixed;right:20px;bottom:20px;width:56px;height:56px;border-radius:50%;" +
    "background:" + color + ";color:#fff;border:0;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25);z-index:2147483646;font-size:24px}" +
    ".wacrm-panel{position:fixed;right:20px;bottom:90px;width:320px;max-width:calc(100vw - 40px);background:#fff;color:#111;" +
    "border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,.25);font:14px system-ui,sans-serif;z-index:2147483646;display:none;overflow:hidden}" +
    ".wacrm-panel.open{display:block}" +
    ".wacrm-head{background:" + color + ";color:#fff;padding:14px 16px;font-weight:600}" +
    ".wacrm-body{padding:14px;display:flex;flex-direction:column;gap:8px}" +
    ".wacrm-body input,.wacrm-body textarea{font:inherit;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;width:100%;box-sizing:border-box}" +
    ".wacrm-body textarea{min-height:70px;resize:vertical}" +
    ".wacrm-send{background:" + color + ";color:#fff;border:0;border-radius:8px;padding:10px;cursor:pointer;font:inherit;font-weight:600}" +
    ".wacrm-send:disabled{opacity:.6;cursor:default}" +
    ".wacrm-status{font-size:12px;color:#555;min-height:16px}";

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.className = "wacrm-btn";
  btn.setAttribute("aria-label", title);
  btn.textContent = "💬";

  var panel = document.createElement("div");
  panel.className = "wacrm-panel";
  panel.innerHTML =
    '<div class="wacrm-head"></div>' +
    '<form class="wacrm-body">' +
    '<input name="name" placeholder="Your name" autocomplete="name">' +
    '<input name="phone" placeholder="WhatsApp number, e.g. +14155550123" required>' +
    '<textarea name="message" placeholder="How can we help?" required></textarea>' +
    '<button class="wacrm-send" type="submit">Send</button>' +
    '<div class="wacrm-status" role="status"></div>' +
    "</form>";
  panel.querySelector(".wacrm-head").textContent = title;

  var form = panel.querySelector("form");
  var statusEl = panel.querySelector(".wacrm-status");
  var sendBtn = panel.querySelector(".wacrm-send");

  btn.addEventListener("click", function () {
    panel.classList.toggle("open");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var phone = form.phone.value.trim();
    var message = form.message.value.trim();
    if (!/^\+[0-9][0-9\s\-()]{6,}$/.test(phone)) {
      statusEl.textContent = "Enter your number with country code, e.g. +14155550123.";
      return;
    }
    sendBtn.disabled = true;
    statusEl.textContent = "Sending…";
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name.value.trim() || undefined,
        phone: phone,
        message: message,
        page: location.href,
      }),
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        statusEl.textContent = "Thanks! We'll reply on WhatsApp.";
        form.message.value = "";
      })
      .catch(function () {
        statusEl.textContent = "Couldn't send. Please try again.";
      })
      .finally(function () {
        sendBtn.disabled = false;
      });
  });

  document.body.appendChild(btn);
  document.body.appendChild(panel);
})();
