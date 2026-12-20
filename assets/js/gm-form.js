/* GM Group Transportation LLC — quote/contact form delivery.
   Sends submissions to gmgroupllc7@gmail.com via FormSubmit AJAX.
   No secrets here: FormSubmit identifies the inbox by the public email
   address in the endpoint; the inbox owner activates it once by email. */
(function () {
  "use strict";
  var ENDPOINT = "https://formsubmit.co/ajax/gmgroupllc7@gmail.com";

  function subjectFor(form) {
    var name = (form.getAttribute("data-name") || form.getAttribute("name") || "").toLowerCase();
    return name.indexOf("contact") !== -1
      ? "New contact message — GM Group Transportation LLC"
      : "New quote request — GM Group Transportation LLC";
  }

  function payload(form) {
    var data = {};
    new FormData(form).forEach(function (value, key) {
      if (key.charAt(0) !== "_") data[key] = value;
    });
    // SMS consent must be explicit in the email, checked or not.
    var box = form.querySelector('input[type="checkbox"][name="sms-consent"]');
    data["sms-consent"] = box && box.checked ? "yes" : "no";
    data["_subject"] = subjectFor(form);
    data["_template"] = "table";
    data["_captcha"] = "false";
    return data;
  }

  function show(el) { if (el) el.style.display = "block"; }
  function hide(el) { if (el) el.style.display = "none"; }

  // Window capture phase: runs before Webflow's own submit handler, which
  // would otherwise show the success panel regardless of delivery.
  window.addEventListener("submit", function (event) {
    var form = event.target;
    if (!form || form.tagName !== "FORM" || !form.classList.contains("quote_form-element")) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    var wrap = form.parentElement;
    var done = wrap ? wrap.querySelector(".w-form-done") : null;
    var fail = wrap ? wrap.querySelector(".w-form-fail") : null;
    var btn = form.querySelector('input[type="submit"], button[type="submit"]');
    var original = btn ? (btn.value || btn.textContent) : "";
    if (btn) {
      btn.disabled = true;
      var wait = btn.getAttribute("data-wait") || "Sending…";
      if ("value" in btn) btn.value = wait; else btn.textContent = wait;
    }
    hide(fail);

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload(form))
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (json) {
        var ok = res.ok && (json.success === true || json.success === "true");
        if (!ok) throw new Error(json.message || ("HTTP " + res.status));
      });
    }).then(function () {
      hide(form);
      show(done);
      if (done) done.scrollIntoView({ behavior: "smooth", block: "center" });
    }).catch(function () {
      if (fail) {
        fail.innerHTML = "<p class=\"margin-0\">Your message could not be sent right now. " +
          "Please call us at <a href=\"tel:+16039378317\">+1 (603) 937-8317</a> or email " +
          "<a href=\"mailto:gmgroupllc7@gmail.com\">gmgroupllc7@gmail.com</a> and we will help you directly.</p>";
        show(fail);
      }
      if (btn) {
        btn.disabled = false;
        if ("value" in btn) btn.value = original; else btn.textContent = original;
      }
    });
  }, true);
})();
