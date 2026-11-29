# Datenschutzerklärung — Struktur

Keine Rechtsberatung. Den finalen Text erstellt der Nutzer mit einem gepflegten Generator oder lässt ihn prüfen. Claude legt die **Struktur** an und trägt nur ein, was aus dem Code sicher hervorgeht. Alles andere bleibt `[PLATZHALTER]`.

Vor dem Schreiben eine **Inventur** aus dem Projekt erstellen (Scanner-Ergebnis + Code):
- Hoster / Server-Standort, Server-Logs
- Formulare (Kontakt, Newsletter, Login, Bestellung) und wohin die Daten gehen (Mailserver, API, Datenbank, Drittdienst)
- Eingebundene Dienste (Analytics, Embeds, Captcha, Zahlungsanbieter, CDN, Fonts)
- Cookies / localStorage und ihr Zweck
- Consent-Tool

## Gliederung
1. **Verantwortlicher**: Name, Anschrift, Kontakt (wie Impressum)
2. **Datenschutzbeauftragter**, falls bestellt
3. **Allgemeines**: Rechtsgrundlagen (Art. 6 Abs. 1 lit. a/b/c/f DSGVO), Speicherdauer, Empfänger
4. **Hosting & Server-Logfiles**: Anbieter, Daten (IP, Zeitpunkt, User-Agent, Referrer), Zweck, Art. 6 Abs. 1 lit. f, Speicherdauer, Auftragsverarbeitungsvertrag
5. **SSL/TLS-Verschlüsselung**
6. **Cookies & Einwilligung**: § 25 Abs. 1 TDDDG + Art. 6 Abs. 1 lit. a DSGVO für nicht notwendige; § 25 Abs. 2 TDDDG für notwendige; Widerruf über „Cookie-Einstellungen“
7. **Kontaktformular / E-Mail-Kontakt**: Daten, Zweck, Rechtsgrundlage (lit. b oder f), Löschung
8. **Newsletter**, falls vorhanden: Double-Opt-In, Versanddienst, Abmeldung
9. **Je eingesetztem Dienst ein Abschnitt**: Anbieter mit Anschrift, Zweck, Daten, Rechtsgrundlage, Drittlandübermittlung (z. B. USA: EU-US Data Privacy Framework, sofern zertifiziert), Speicherdauer, Link zur Datenschutzerklärung des Anbieters
10. **Betroffenenrechte**: Auskunft (Art. 15), Berichtigung (16), Löschung (17), Einschränkung (18), Datenübertragbarkeit (20), Widerspruch (21, hervorgehoben), Widerruf von Einwilligungen (Art. 7 Abs. 3), Beschwerderecht bei einer Aufsichtsbehörde (Art. 77; für Bayern bei nicht-öffentlichen Stellen: BayLDA)
11. **Stand**: Datum

## Typische Fehler
- Dienste genannt, die gar nicht genutzt werden (oder genutzte fehlen)
- Veraltete Rechtsgrundlagen: „Privacy Shield“ (2020 gekippt), „TTDSG“ (jetzt TDDDG)
- Datenschutzerklärung nur als PDF oder nur im Cookie-Banner
