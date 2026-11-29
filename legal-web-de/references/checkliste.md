# Checkliste — technische Rechtsrisiken deutscher Websites

Rechtsstand: November 2026. Keine Rechtsberatung.

Severity: **Hoch** = typischer Abmahn- oder Bußgeldgrund · **Mittel** = Risiko, oft mit Einwilligung lösbar · **Hinweis** = prüfen.

## Pflichtseiten
| # | Prüfpunkt | Severity | Grundlage |
|---|---|---|---|
| P1 | Impressum vorhanden, von jeder Seite mit max. 2 Klicks erreichbar, Link heißt „Impressum“ | Hoch | § 5 DDG |
| P2 | Impressum vollständig (siehe `impressum.md`) | Hoch | § 5 DDG |
| P3 | Kein Link/Hinweis mehr auf die EU-OS-Plattform (ec.europa.eu/consumers/odr) | Hoch | VO (EU) 2024/3228 |
| P4 | Veraltete Gesetzesnamen („§ 5 TMG“, „TTDSG“) ersetzt durch DDG / TDDDG | Hinweis | — |
| P5 | Datenschutzerklärung vorhanden, von jeder Seite erreichbar | Hoch | Art. 13 DSGVO |
| P6 | Datenschutzerklärung nennt alle tatsächlich genutzten Dienste | Hoch | Art. 13 DSGVO |
| P7 | VSBG-Hinweis (Bereitschaft zur Verbraucherschlichtung) bei Unternehmen > 10 Beschäftigte | Mittel | § 36 VSBG |
| P8 | Redaktionelle Inhalte: verantwortliche Person benannt | Mittel | § 18 Abs. 2 MStV |

## Drittanbieter beim ersten Laden
Jede Anfrage an fremde Server überträgt die IP-Adresse. Ohne Einwilligung oder tragfähiges berechtigtes Interesse ist das angreifbar.

| # | Prüfpunkt | Severity | Fix |
|---|---|---|---|
| D1 | Google Fonts von fonts.googleapis.com / fonts.gstatic.com | Hoch | Lokal hosten |
| D2 | Andere Font-/Icon-CDNs (Adobe Fonts, Font Awesome Kit, Bunny Fonts) | Mittel | Lokal hosten |
| D3 | JS/CSS von CDNs (jsDelivr, unpkg, cdnjs, code.jquery.com, ajax.googleapis.com) | Mittel | npm + bundeln / `/vendor` |
| D4 | YouTube-/Vimeo-Iframes direkt eingebunden (auch youtube-nocookie lädt Google-Ressourcen) | Hoch | 2-Klick |
| D5 | Google-Maps-Iframe / Maps-API direkt | Hoch | 2-Klick oder statisches Bild + Link |
| D6 | Social-Embeds (Instagram, X, TikTok, Facebook, Spotify, Discord-Widget) | Hoch | 2-Klick |
| D7 | Gravatar-Avatare | Mittel | Lokale Avatare / Initialen |
| D8 | Google reCAPTCHA | Mittel | Honeypot, ALTCHA, Friendly Captcha |

## Tracking & Consent (§ 25 TDDDG)
| # | Prüfpunkt | Severity |
|---|---|---|
| C1 | Google Analytics / Tag Manager, Meta Pixel, TikTok Pixel, LinkedIn Insight, Hotjar, Microsoft Clarity laden erst nach Opt-in | Hoch |
| C2 | Banner hat „Ablehnen“ auf erster Ebene, gleich groß und gleich auffällig wie „Akzeptieren“ | Hoch |
| C3 | Keine vorangekreuzten Kästchen, kein „Weitersurfen = Zustimmung“ | Hoch |
| C4 | Banner verdeckt Impressum/Datenschutz nicht | Hoch |
| C5 | Einwilligung jederzeit widerrufbar („Cookie-Einstellungen“-Link im Footer) | Hoch |
| C6 | Banner nennt Zwecke und Anbieter | Mittel |
| C7 | Selbst gehostete, cookielose Statistik (Matomo ohne Cookies, Plausible, Umami) in Datenschutzerklärung erwähnt | Hinweis |
| C8 | Eigene Cookies/localStorage nur, wenn unbedingt erforderlich (Login, Warenkorb, Consent-Speicherung, Theme-Wahl strittig) | Hinweis |

## Formulare
| # | Prüfpunkt | Severity |
|---|---|---|
| F1 | Link zur Datenschutzerklärung beim Absenden-Button | Mittel |
| F2 | Nur nötige Pflichtfelder | Mittel |
| F3 | Keine vorangekreuzten Einwilligungs-Checkboxen | Hoch |
| F4 | Newsletter mit Double-Opt-In | Hoch |
| F5 | Übertragung nur per HTTPS | Hoch |

## Shops / kostenpflichtige Angebote
| # | Prüfpunkt | Severity |
|---|---|---|
| S1 | AGB, Widerrufsbelehrung, Muster-Widerrufsformular | Hoch |
| S2 | Preise inkl. MwSt., Versandkosten sichtbar | Hoch |
| S3 | Bestellbutton „zahlungspflichtig bestellen“ (o. ä. eindeutig) | Hoch |
| S4 | Kündigungsbutton bei online abschließbaren Abos | Hoch |
| S5 | Barrierefreiheit nach BFSG (außer Kleinstunternehmen) | Mittel |
