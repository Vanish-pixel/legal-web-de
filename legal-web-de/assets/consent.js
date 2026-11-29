/*! legal-web-de consent.js — minimal, dependency-free consent manager (MIT)
 * - Blocks <script type="text/plain" data-consent="category"> until opt-in
 * - "Alle ablehnen" and "Alle akzeptieren" are equally prominent on the first layer
 * - Nothing is pre-selected; Impressum/Datenschutz links stay reachable
 * - Re-open anytime via any element with [data-consent-open]
 * Config via attributes on the <script> tag:
 *   data-categories="statistics,marketing"   data-privacy-url="/datenschutz"
 *   data-imprint-url="/impressum"            data-version="1" (bump to ask again)
 * Not legal advice. Name the vendors and purposes in your Datenschutzerklärung.
 */
(() => {
  const me = document.currentScript;
  const cfg = {
    cats: (me?.dataset.categories || "statistics,marketing").split(",").map((s) => s.trim()).filter(Boolean),
    privacy: me?.dataset.privacyUrl || "/datenschutz",
    imprint: me?.dataset.imprintUrl || "/impressum",
    version: me?.dataset.version || "1",
  };
  const LABELS = {
    statistics: ["Statistik", "Hilft uns zu verstehen, wie die Website genutzt wird."],
    marketing: ["Marketing", "Wird genutzt, um Werbung relevanter zu machen."],
    media: ["Externe Medien", "Inhalte von Video- und Kartenanbietern."],
  };
  const KEY = "lwd-consent";

  const read = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      return v && v.version === cfg.version ? v : null;
    } catch { return null; }
  };
  const save = (granted) => {
    const v = { version: cfg.version, date: new Date().toISOString(), granted };
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {}
    return v;
  };

  const activate = (granted) => {
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach((old) => {
      if (!granted.includes(old.dataset.consent) || old.dataset.lwdDone) return;
      old.dataset.lwdDone = "1";
      const s = document.createElement("script");
      for (const a of old.attributes) if (!["type", "data-consent", "data-src", "data-lwd-done"].includes(a.name)) s.setAttribute(a.name, a.value);
      if (old.dataset.src) s.src = old.dataset.src; else s.textContent = old.textContent;
      old.after(s);
    });
    document.dispatchEvent(new CustomEvent("consent:change", { detail: { granted } }));
    window.lwdConsent = { granted };
  };

  const css = `
  .lwd{position:fixed;inset:auto 16px 16px 16px;max-width:560px;margin:0 auto;z-index:2147483000;
    background:#fff;color:#1b1b1f;border-radius:16px;box-shadow:0 8px 32px rgb(0 0 0/.25);
    font:15px/1.5 system-ui,sans-serif;padding:20px}
  @media (prefers-color-scheme:dark){.lwd{background:#232329;color:#e6e6ea}}
  .lwd h2{font-size:17px;margin:0 0 8px}.lwd p{margin:0 0 12px}
  .lwd a{color:inherit}
  .lwd .row{display:flex;gap:8px;flex-wrap:wrap}
  .lwd button{flex:1 1 140px;min-height:44px;border-radius:999px;border:2px solid currentColor;
    background:transparent;color:inherit;font:600 15px system-ui,sans-serif;cursor:pointer}
  .lwd fieldset{border:0;padding:0;margin:0 0 12px}
  .lwd label{display:flex;gap:10px;align-items:flex-start;margin:8px 0}
  .lwd input{width:20px;height:20px;margin-top:2px}
  .lwd small{display:block;opacity:.75}
  .lwd .links{font-size:13px;margin:12px 0 0;opacity:.85}`;

  let box;
  const close = () => { box?.remove(); box = null; };
  const decide = (granted) => { save(granted); close(); activate(granted); };

  const open = (showDetails = false) => {
    close();
    if (!document.getElementById("lwd-style")) {
      const st = document.createElement("style"); st.id = "lwd-style"; st.textContent = css; document.head.append(st);
    }
    const current = read()?.granted || [];
    box = document.createElement("div");
    box.className = "lwd"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "false");
    box.setAttribute("aria-labelledby", "lwd-title");
    const details = cfg.cats.map((c) => {
      const [name, desc] = LABELS[c] || [c, ""];
      return `<label><input type="checkbox" value="${c}" ${current.includes(c) ? "checked" : ""}>
        <span><strong>${name}</strong><small>${desc}</small></span></label>`;
    }).join("");
    box.innerHTML = `
      <h2 id="lwd-title">Cookies & externe Dienste</h2>
      <p>Wir nutzen notwendige Speicherung, damit die Seite funktioniert. Weitere Dienste
        setzen wir nur mit deiner Einwilligung ein. Du kannst sie jederzeit über
        „Cookie-Einstellungen“ widerrufen. Details in der <a href="${cfg.privacy}">Datenschutzerklärung</a>.</p>
      <fieldset ${showDetails ? "" : "hidden"}><legend hidden>Kategorien</legend>
        <label><input type="checkbox" checked disabled><span><strong>Notwendig</strong>
          <small>Speichert z. B. deine Auswahl in diesem Banner.</small></span></label>${details}</fieldset>
      <div class="row">
        <button type="button" data-a="deny">Alle ablehnen</button>
        <button type="button" data-a="accept">Alle akzeptieren</button>
      </div>
      <div class="row" style="margin-top:8px">
        <button type="button" data-a="${showDetails ? "save" : "details"}">${showDetails ? "Auswahl speichern" : "Einstellungen"}</button>
      </div>
      <p class="links"><a href="${cfg.imprint}">Impressum</a> · <a href="${cfg.privacy}">Datenschutz</a></p>`;
    box.addEventListener("click", (e) => {
      const a = e.target.closest("button")?.dataset.a;
      if (a === "deny") decide([]);
      if (a === "accept") decide([...cfg.cats]);
      if (a === "details") open(true);
      if (a === "save") decide([...box.querySelectorAll('input[value]:checked')].map((i) => i.value));
    });
    document.body.append(box);
    box.querySelector("button")?.focus({ preventScroll: true });
  };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-consent-open]");
    if (t) { e.preventDefault(); open(true); }
  });

  window.lwdConsentOpen = open;
  const init = () => { const s = read(); if (s) activate(s.granted); else open(false); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
