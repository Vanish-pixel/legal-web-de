#!/usr/bin/env node
// legal-web-de scanner — finds typical technical legal risks in German websites.
// Usage: node scan.mjs <dir> [--json] [--include-build]
// No dependencies. Exit code 1 if any "hoch" finding exists (for CI).
// Pattern-based: confirm every finding in the code. Not legal advice.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";

const args = process.argv.slice(2);
const root = args.find((a) => !a.startsWith("--")) || ".";
const asJson = args.includes("--json");
const includeBuild = args.includes("--include-build");

const EXT = new Set([".html", ".htm", ".js", ".mjs", ".cjs", ".jsx", ".ts", ".tsx", ".vue",
  ".svelte", ".astro", ".php", ".twig", ".liquid", ".hbs", ".ejs", ".njk", ".erb",
  ".css", ".scss", ".sass", ".less", ".md", ".mdx"]);
const SKIP = new Set(["node_modules", ".git", "vendor", ".next", ".nuxt", ".svelte-kit",
  ".cache", "coverage", ".turbo", ".vercel", ".output"]);
const BUILD = new Set(["dist", "build", "out", "public/build"]);

// id, severity, label, regex, fix hint
const RULES = [
  ["D1", "hoch", "Google Fonts vom Google-Server", /fonts\.(googleapis|gstatic)\.com/i, "Fonts lokal hosten (fixes.md → Google Fonts)"],
  ["D2", "mittel", "Font-/Icon-CDN", /use\.typekit\.net|p\.typekit\.net|kit\.fontawesome\.com|use\.fontawesome\.com|fonts\.bunny\.net/i, "Fonts/Icons lokal hosten"],
  ["D3", "mittel", "Bibliothek von CDN", /cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|code\.jquery\.com|ajax\.googleapis\.com|stackpath\.bootstrapcdn\.com|maxcdn\.bootstrapcdn\.com|cdn\.tailwindcss\.com/i, "Per npm bundeln oder nach /vendor kopieren"],
  ["D4", "hoch", "Video-Embed direkt eingebunden", /youtube(-nocookie)?\.com\/embed|player\.vimeo\.com|youtube\.com\/iframe_api/i, "2-Klick-Lösung (assets/two-click.js)"],
  ["D5", "hoch", "Google Maps direkt eingebunden", /google\.[a-z.]+\/maps\/embed|maps\.googleapis\.com|maps\.google\.[a-z.]+\/maps\?.*output=embed/i, "2-Klick oder statisches Kartenbild"],
  ["D6", "hoch", "Social-Media-Embed/Widget", /platform\.twitter\.com|platform\.x\.com|instagram\.com\/embed|instagram\.com\/p\/[^"']+\/embed|tiktok\.com\/embed|connect\.facebook\.net\/[^"']*sdk|facebook\.com\/plugins|open\.spotify\.com\/embed|discord(app)?\.com\/widget|widgetbot\.io|e\.widgetbot\.io/i, "2-Klick-Lösung (assets/two-click.js)"],
  ["D7", "mittel", "Gravatar", /gravatar\.com\/avatar/i, "Lokale Avatare oder Initialen"],
  ["D8", "mittel", "Google reCAPTCHA", /google\.com\/recaptcha|recaptcha\.net|grecaptcha/i, "Honeypot, ALTCHA oder Friendly Captcha"],
  ["C1", "hoch", "Tracking/Marketing-Skript", /googletagmanager\.com|google-analytics\.com|gtag\(\s*['"]config|connect\.facebook\.net\/[^"']*fbevents|fbq\(\s*['"]init|analytics\.tiktok\.com|snap\.licdn\.com|static\.hotjar\.com|clarity\.ms|bat\.bing\.com|googleadservices\.com|doubleclick\.net/i, "Nur nach Opt-in laden (assets/consent.js) — prüfen, ob bereits gesperrt"],
  ["C7", "hinweis", "Statistik-Tool", /plausible\.io\/js|matomo\.js|piwik\.js|umami|_paq\.push/i, "In Datenschutzerklärung nennen; bei Cookies Einwilligung"],
  ["C8", "hinweis", "Cookie/localStorage wird gesetzt", /document\.cookie\s*=|localStorage\.setItem|sessionStorage\.setItem/i, "Nur ohne Einwilligung, wenn unbedingt erforderlich (§ 25 Abs. 2 TDDDG)"],
  ["P3", "hoch", "Link/Hinweis auf abgeschaffte OS-Plattform", /ec\.europa\.eu\/consumers\/odr|Plattform zur Online-Streitbeilegung|OS-Plattform/i, "Hinweis und Link entfernen (seit 20.07.2025 abgeschafft)"],
  ["P4", "hinweis", "Veralteter Gesetzesname", /§\s*5\s*TMG|Telemediengesetz|\bTTDSG\b|Privacy Shield/i, "Aktualisieren: § 5 DDG, TDDDG, EU-US Data Privacy Framework"],
  ["F5", "hoch", "Formular sendet über HTTP", /<form[^>]+action=["']http:\/\//i, "HTTPS verwenden"],
  ["F3", "hoch", "Vorangekreuzte Checkbox (prüfen, ob Einwilligung)", /type=["']checkbox["'][^>]*\bchecked\b|\bchecked\b[^>]*type=["']checkbox["']/i, "Einwilligungs-Checkboxen dürfen nicht vorausgewählt sein"],
];

const SEV_ORDER = { hoch: 0, mittel: 1, hinweis: 2 };
const findings = [];
let sawImprintLink = false, sawPrivacyLink = false, sawForm = false, formFilesWithoutPrivacy = [];
let filesScanned = 0;

function walk(dir) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const name of entries) {
    const p = join(dir, name);
    const rel = relative(root, p).replace(/\\/g, "/");
    let st; try { st = statSync(p); } catch { continue; }
    if (st.isDirectory()) {
      if (SKIP.has(name)) continue;
      if (!includeBuild && (BUILD.has(name) || BUILD.has(rel))) continue;
      walk(p);
    } else if (EXT.has(extname(name).toLowerCase()) && st.size < 2_000_000) {
      if (/\.min\.(js|css)$/i.test(name) && !includeBuild) continue;
      scanFile(p, rel);
    }
  }
}

function scanFile(path, rel) {
  const text = readFileSync(path, "utf8");
  filesScanned++;
  if (/href=["'][^"']*(impressum|imprint|legal-notice)/i.test(text) || /to=["'][^"']*impressum/i.test(text)) sawImprintLink = true;
  if (/href=["'][^"']*(datenschutz|privacy)/i.test(text) || /to=["'][^"']*datenschutz/i.test(text)) sawPrivacyLink = true;
  if (/<form[\s>]/i.test(text)) {
    sawForm = true;
    if (!/datenschutz|privacy/i.test(text)) formFilesWithoutPrivacy.push(rel);
  }
  const lines = text.split(/\r?\n/);
  for (const [id, severity, label, re, fix] of RULES) {
    lines.forEach((line, i) => {
      if (!re.test(line)) return;
      const blocked = /type=["']text\/plain["'][^>]*data-consent|data-consent[^>]*type=["']text\/plain["']|class=["'][^"']*tc-embed/i.test(line);
      if (id === "P3" && /legal-web-de|OS-Plattform entfernen/i.test(line)) return;
      findings.push({
        id, severity: blocked && severity === "hoch" ? "hinweis" : severity,
        label: blocked ? `${label} (scheinbar per Consent/2-Klick gesperrt — prüfen)` : label,
        file: rel, line: i + 1, excerpt: line.trim().slice(0, 140), fix,
      });
    });
  }
}

walk(root);

if (filesScanned > 0) {
  if (!sawImprintLink) findings.push({ id: "P1", severity: "hoch", label: "Kein Link zu einem Impressum gefunden", file: "(Projekt)", line: 0, excerpt: "", fix: "Footer-Link „Impressum“ auf jeder Seite (impressum.md)" });
  if (!sawPrivacyLink) findings.push({ id: "P5", severity: "hoch", label: "Kein Link zur Datenschutzerklärung gefunden", file: "(Projekt)", line: 0, excerpt: "", fix: "Footer-Link „Datenschutz“ auf jeder Seite (datenschutz.md)" });
  for (const f of formFilesWithoutPrivacy) findings.push({ id: "F1", severity: "mittel", label: "Formular ohne Hinweis auf Datenschutzerklärung", file: f, line: 0, excerpt: "", fix: "Hinweis + Link beim Absenden-Button (fixes.md → Formular)" });
}

findings.sort((a, b) => SEV_ORDER[a.severity] - SEV_ORDER[b.severity] || a.file.localeCompare(b.file) || a.line - b.line);
const count = (s) => findings.filter((f) => f.severity === s).length;
const summary = { filesScanned, hoch: count("hoch"), mittel: count("mittel"), hinweis: count("hinweis") };

if (asJson) {
  console.log(JSON.stringify({ root, summary, findings }, null, 2));
} else {
  const icon = { hoch: "🔴 HOCH", mittel: "🟠 MITTEL", hinweis: "🔵 HINWEIS" };
  console.log(`legal-web-de · ${filesScanned} Dateien geprüft in ${root}\n`);
  if (!findings.length) console.log("✅ Keine typischen technischen Risiken gefunden. (Manuelle Prüfung trotzdem nötig: Banner-Design, Inhalte der Pflichtseiten.)");
  let last = "";
  for (const f of findings) {
    if (f.severity !== last) { console.log(`\n${icon[f.severity]}`); last = f.severity; }
    const loc = f.line ? `${f.file}:${f.line}` : f.file;
    console.log(`  [${f.id}] ${f.label}\n        ${loc}${f.excerpt ? "  →  " + f.excerpt : ""}\n        Fix: ${f.fix}`);
  }
  console.log(`\nErgebnis: ${summary.hoch} hoch · ${summary.mittel} mittel · ${summary.hinweis} Hinweise`);
  console.log("Musterbasierte Prüfung, keine Rechtsberatung. Fundstellen im Code bestätigen.");
}
process.exit(summary.hoch > 0 ? 1 : 0);
