# Fixes — Code-Snippets

## Google Fonts lokal hosten

**npm (Vite, Next, Astro, …)**
```bash
npm i @fontsource-variable/inter
```
```js
// main.js / layout
import "@fontsource-variable/inter";
```
```css
body { font-family: "Inter Variable", system-ui, sans-serif; }
```

**Ohne Build-Tool**: woff2-Dateien herunterladen (z. B. über den „google-webfonts-helper“ oder direkt von Fontsource), nach `/fonts` legen:
```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter-latin-400.woff2") format("woff2");
  font-weight: 400; font-style: normal; font-display: swap;
}
```
Danach **alle** `<link href="https://fonts.googleapis.com/...">`, `@import url(https://fonts.googleapis.com/...)` und `preconnect` zu `fonts.gstatic.com` entfernen. Auch in CSS-Dateien, Themes und Plugins suchen.

Next.js: `next/font/google` lädt die Fonts beim Build herunter und hostet sie selbst, das ist ok. `<link>`-Tags auf Google sind es nicht.

## CDN-Bibliotheken ersetzen
```html
<!-- vorher -->
<script src="https://cdn.jsdelivr.net/npm/alpinejs@3/dist/cdn.min.js" defer></script>
<!-- nachher -->
<script src="/vendor/alpine.min.js" defer></script>
```
Oder `npm i alpinejs` und über den Bundler importieren.

## 2-Klick-Embeds (`assets/two-click.js`)
```html
<div class="tc-embed" data-provider="YouTube"
     data-src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
     data-privacy="https://policies.google.com/privacy"
     style="aspect-ratio:16/9"></div>

<script src="/js/two-click.js" defer></script>
```
Für Google Maps alternativ ein statisches Kartenbild (selbst gehostet) mit Link „In Google Maps öffnen“. Dann fließen beim Laden keine Daten.

## Consent für Skripte (`assets/consent.js`)
Tracking-Skripte bekommen `type="text/plain"` und eine Kategorie. Sie laufen erst nach Einwilligung:
```html
<script type="text/plain" data-consent="statistics"
        data-src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>
<script type="text/plain" data-consent="statistics">
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-XXXX');
</script>

<footer>
  <a href="/impressum">Impressum</a> · <a href="/datenschutz">Datenschutz</a> ·
  <a href="#" data-consent-open>Cookie-Einstellungen</a>
</footer>

<script src="/js/consent.js"
        data-privacy-url="/datenschutz" data-imprint-url="/impressum"
        data-categories="statistics,marketing" defer></script>
```

## Footer-Pflichtlinks
```html
<footer>
  <nav aria-label="Rechtliches">
    <a href="/impressum">Impressum</a>
    <a href="/datenschutz">Datenschutz</a>
    <a href="#" data-consent-open>Cookie-Einstellungen</a> <!-- nur mit Consent -->
  </nav>
</footer>
```

## Formular
```html
<form action="/api/kontakt" method="post">
  <label>Name <input name="name" required autocomplete="name"></label>
  <label>E-Mail <input name="email" type="email" required autocomplete="email"></label>
  <label>Nachricht <textarea name="message" required></textarea></label>
  <!-- Honeypot statt reCAPTCHA -->
  <input name="website" tabindex="-1" autocomplete="off" hidden>
  <p class="hint">Mit dem Absenden werden deine Angaben zur Bearbeitung der Anfrage verarbeitet.
     Mehr in der <a href="/datenschutz">Datenschutzerklärung</a>.</p>
  <button type="submit">Nachricht senden</button>
</form>
```

## Gravatar ersetzen
Initialen-Avatar per CSS oder lokal gespeicherte Profilbilder. Keine `gravatar.com/avatar/`-URLs.

## OS-Plattform entfernen
Jeden Satz wie „Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit …“ samt Link auf `ec.europa.eu/consumers/odr` aus Impressum, AGB, Footer und E-Mail-Signaturen löschen.
