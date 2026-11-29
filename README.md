# legal-web-de

> 🇬🇧 **English summary below** · Claude skill for legally compliant German websites (DSGVO/GDPR, Impressum, cookie consent)

**Ein Agent-Skill, mit dem Claude (und andere KI-Coding-Agents) deutsche Websites ohne die typischen Abmahnfallen baut und bestehende Projekte prüft.**

Google Fonts vom CDN, YouTube-Iframes, Tracking vor der Einwilligung, ein vergessener OS-Plattform-Link: Das sind die Klassiker, wegen denen Abmahnungen kommen. Der Skill sorgt dafür, dass sie gar nicht erst im Code landen, und findet sie in alten Projekten.

![Cookie-Banner und 2-Klick-Embed aus legal-web-de](docs/banner.png)

> ⚠️ **Keine Rechtsberatung.** legal-web-de kümmert sich um die *Technik* (was lädt wann von wo) und die *Struktur* der Pflichtseiten. Rechtstexte wie Datenschutzerklärung oder AGB kommen von einem Anwalt oder einem gepflegten Generator.

## Was drin ist

| | |
|---|---|
| **Build-Modus** | Neue Seiten bekommen automatisch lokale Fonts, gebündelte Libraries, 2-Klick-Embeds, Opt-in-Tracking, Footer-Pflichtlinks und datensparsame Formulare |
| **Audit-Modus** | Scanner findet Risiken mit Datei und Zeile, sortiert nach Schwere, und Claude repariert sie |
| `scripts/scan.mjs` | Zero-Dependency-Scanner, auch standalone und in CI nutzbar |
| `assets/consent.js` | Mini-Consent-Manager (~6 KB): „Ablehnen“ gleichwertig zu „Akzeptieren“, nichts vorausgewählt, jederzeit widerrufbar |
| `assets/two-click.js` | YouTube, Maps, Instagram & Co. laden erst nach Klick |
| `references/` | Checkliste mit Rechtsgrundlagen, Impressum-Vorlagen (§ 5 DDG), Struktur der Datenschutzerklärung, Code-Fixes |

Rechtsstand: November 2026 (DDG, TDDDG, Abschaffung der OS-Plattform zum 20.07.2025).

## Installation

**Claude Code**
```bash
git clone https://github.com/Vanish-pixel/legal-web-de.git
cp -r legal-web-de/legal-web-de ~/.claude/skills/
```

**Claude.ai / Claude App**: Den Ordner `legal-web-de/` als ZIP packen und in den Claude-Einstellungen bei den Skills hochladen.

**Andere Agents** (Codex, Cursor, Gemini CLI …): Ordner `legal-web-de/` in das Skills-Verzeichnis des Agents kopieren.

## Nutzung

Einfach normal mit Claude reden, der Skill springt von selbst an:

> „Bau mir eine Landingpage für meinen Minecraft-Server, rechtssicher für Deutschland.“

> „Prüf mal mein Projekt auf DSGVO-Probleme.“

> „Mach mir ein Impressum für meine UG.“

### Scanner ohne KI

```bash
node legal-web-de/scripts/scan.mjs ./mein-projekt
node legal-web-de/scripts/scan.mjs ./mein-projekt --json
```

```
🔴 HOCH
  [D1] Google Fonts vom Google-Server
        index.html:3  →  <link href="https://fonts.googleapis.com/css2?family=Inter" ...>
        Fix: Fonts lokal hosten (fixes.md → Google Fonts)
  [P3] Link/Hinweis auf abgeschaffte OS-Plattform
        impressum.html:22  →  <a href="https://ec.europa.eu/consumers/odr">...
        Fix: Hinweis und Link entfernen (seit 20.07.2025 abgeschafft)
```

Exit-Code 1 bei Funden der Stufe „hoch“, damit passt er in jede CI.

### GitHub Action
```yaml
- uses: actions/checkout@v4
- run: npx --yes degit Vanish-pixel/legal-web-de/legal-web-de/scripts .lwd
- run: node .lwd/scan.mjs .
```

## Was der Scanner findet

Google Fonts und andere Font-CDNs · JS/CSS von jsDelivr, unpkg, cdnjs · YouTube, Vimeo, Google Maps · Instagram, X, TikTok, Facebook, Spotify, Discord-Widgets · Gravatar · reCAPTCHA · Google Analytics/Tag Manager, Meta Pixel, TikTok Pixel, LinkedIn, Hotjar, Clarity · OS-Plattform-Links · veraltete Gesetzesnamen (TMG, TTDSG, Privacy Shield) · HTTP-Formulare · vorangekreuzte Checkboxen · fehlende Impressum-/Datenschutz-Links · Formulare ohne Datenschutzhinweis

Was er **nicht** kann: Inhalte prüfen, die ein CMS erst zur Laufzeit lädt, die Gestaltung eines Fremd-Banners beurteilen oder sagen, ob dein Impressum inhaltlich stimmt. Dafür gibt es die Checkliste, die Claude im Audit mit abarbeitet.

## Mitmachen

Neue Dienste für den Scanner, Fehlalarme, neue Urteile oder Gesetzesänderungen: Issues und Pull Requests sind willkommen. Bitte bei Rechtsänderungen eine Quelle verlinken (IHK, Gesetzestext, Kanzlei-Artikel).

## English

**legal-web-de** is an Agent Skill for Claude (Claude Code, Claude.ai) and other coding agents that read `SKILL.md`. It helps build websites for the German market that avoid the most common legal pitfalls, and audits existing projects for them.

- **Build mode:** self-hosted fonts instead of Google Fonts, bundled libraries instead of CDNs, two-click embeds for YouTube/Maps/social, tracking only after opt-in, required footer links (Impressum, Datenschutz), privacy-friendly forms
- **Audit mode:** a zero-dependency scanner (`scripts/scan.mjs`) reports risks by file and line (Google Fonts, CDNs, embeds, analytics pixels, reCAPTCHA, removed EU ODR platform links, outdated law names) and exits non-zero for CI
- **Drop-in assets:** a ~6 KB consent manager with an equally prominent "reject all" button, and a two-click embed script
- **References:** checklist with legal bases (§ 5 DDG, § 25 TDDDG, DSGVO/GDPR, MStV, VSBG, BFSG), Impressum templates, privacy policy structure

Covers German law as of November 2026. **Not legal advice**: it handles the technical side and page structure; legal texts should come from a lawyer or a maintained generator.

Keywords: Claude skill, agent skill, GDPR Germany, DSGVO, Impressum generator, cookie banner, cookie consent, Google Fonts GDPR, German website legal compliance, TDDDG, DDG.

## Lizenz

MIT © 2026 Vanish-pixel
