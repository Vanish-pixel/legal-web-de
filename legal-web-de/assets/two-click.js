/*! legal-web-de two-click.js — load third-party iframes only after a click (MIT)
 * <div class="tc-embed" data-provider="YouTube"
 *      data-src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
 *      data-privacy="https://policies.google.com/privacy"
 *      data-title="Video: Trailer" style="aspect-ratio:16/9"></div>
 * Optional: data-remember="media" → loads automatically once the user granted
 * the "media" category in consent.js.
 */
(() => {
  const css = `
  .tc-embed{position:relative;display:grid;place-items:center;width:100%;min-height:200px;
    background:#1f1f24;color:#f2f2f5;border-radius:12px;overflow:hidden;font:15px/1.5 system-ui,sans-serif}
  .tc-embed iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .tc-box{max-width:440px;padding:20px;text-align:center}
  .tc-box p{margin:0 0 12px}.tc-box a{color:inherit}
  .tc-box button{min-height:44px;padding:0 22px;border-radius:999px;border:0;
    background:#f2f2f5;color:#1f1f24;font:600 15px system-ui,sans-serif;cursor:pointer}`;
  const st = document.createElement("style"); st.textContent = css; document.head.append(st);

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = (el) => {
    if (el.dataset.loaded) return;
    el.dataset.loaded = "1";
    const f = document.createElement("iframe");
    f.src = el.dataset.src;
    f.title = el.dataset.title || `${el.dataset.provider || "Externer"} Inhalt`;
    f.loading = "lazy";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    el.replaceChildren(f);
  };

  const setup = (el) => {
    const p = esc(el.dataset.provider || "einem Drittanbieter");
    const privacy = el.dataset.privacy ? ` (<a href="${esc(el.dataset.privacy)}" target="_blank" rel="noopener">Datenschutz</a>)` : "";
    el.innerHTML = `<div class="tc-box"><p>Hier wird ein Inhalt von <strong>${p}</strong> geladen.
      Dabei werden Daten wie deine IP-Adresse an ${p} übertragen${privacy}.</p>
      <button type="button">Inhalt laden</button></div>`;
    el.querySelector("button").addEventListener("click", () => load(el));
  };

  const auto = (granted) => document.querySelectorAll(".tc-embed[data-remember]").forEach((el) => {
    if (granted.includes(el.dataset.remember)) load(el);
  });

  const init = () => {
    document.querySelectorAll(".tc-embed").forEach(setup);
    if (window.lwdConsent) auto(window.lwdConsent.granted);
  };
  document.addEventListener("consent:change", (e) => auto(e.detail.granted));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
