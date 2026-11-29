# Impressum (§ 5 DDG)

Keine Rechtsberatung. Daten **immer beim Nutzer erfragen**, nie erfinden. Fehlende Angaben als `[PLATZHALTER]` stehen lassen.

## Wer braucht eins?
Alle „geschäftsmäßigen“ digitalen Dienste, in der Regel gegen Entgelt. Darunter fallen auch Freelancer-Portfolios, Vereinsseiten, Blogs mit Werbung/Affiliate-Links und Social-Media-Profile von Unternehmen. Rein private Seiten ohne wirtschaftlichen Bezug sind ausgenommen. Im Zweifel: Impressum anlegen.

## Pflichtangaben
| Angabe | Wann | Hinweise |
|---|---|---|
| Name | immer | Natürliche Person: Vor- und Nachname. Unternehmen: vollständige Firma inkl. Rechtsform (z. B. „Muster UG (haftungsbeschränkt)“) |
| Ladungsfähige Anschrift | immer | Straße, Hausnummer, PLZ, Ort. **Kein Postfach.** |
| Vertretungsberechtigte | juristische Personen, Personengesellschaften | z. B. Geschäftsführer bei GmbH/UG, Vorstand bei e. V./AG |
| E-Mail-Adresse | immer | |
| Zweiter schneller Kontaktweg | immer | Telefon oder Kontaktformular mit schneller Antwort |
| Registereintrag | falls eingetragen | Handels-, Vereins-, Partnerschafts- oder Genossenschaftsregister: Registergericht + Nummer |
| USt-IdNr. / W-IdNr. | falls vorhanden | **Nicht** die Steuernummer angeben |
| Aufsichtsbehörde | bei erlaubnispflichtiger Tätigkeit | z. B. Gaststätten, Makler, Versicherungsvermittler |
| Berufsrechtliche Angaben | reglementierte Berufe | Kammer, gesetzliche Berufsbezeichnung + Staat der Verleihung, berufsrechtliche Regelungen mit Link |
| Kapital | GmbH/AG, nur wenn angegeben | Wenn genannt, dann auch der Gesamtbetrag ausstehender Einlagen |
| Abwicklung/Liquidation | falls zutreffend | |

Zusätzlich, falls zutreffend:
- **§ 18 Abs. 2 MStV**: Bei journalistisch-redaktionellen Inhalten eine verantwortliche Person mit Name und Anschrift.
- **§ 36 VSBG**: Unternehmen mit mehr als 10 Beschäftigten geben an, ob sie an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilnehmen.
- **Nicht mehr aufnehmen:** Link zur EU-OS-Plattform (seit 20.07.2025 abgeschafft).

## Vorlage (Einzelperson / Freelancer)
```html
<h1>Impressum</h1>
<h2>Angaben gemäß § 5 DDG</h2>
<p>[VORNAME NACHNAME]<br>
[ZUSATZ, z. B. Webdesign]<br>
[STRASSE HAUSNUMMER]<br>
[PLZ ORT]</p>

<h2>Kontakt</h2>
<p>E-Mail: <a href="mailto:[E-MAIL]">[E-MAIL]</a><br>
Telefon: [TELEFON] <!-- oder: Kontaktformular verlinken --></p>

<!-- nur falls vorhanden -->
<h2>Umsatzsteuer-ID</h2>
<p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [DE123456789]</p>

<!-- nur bei redaktionellen Inhalten -->
<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
<p>[VORNAME NACHNAME], [ANSCHRIFT]</p>
```

## Vorlage (UG / GmbH)
```html
<h1>Impressum</h1>
<h2>Angaben gemäß § 5 DDG</h2>
<p>[FIRMA] UG (haftungsbeschränkt)<br>
[STRASSE HAUSNUMMER]<br>
[PLZ ORT]</p>
<p>Vertreten durch die Geschäftsführung: [NAME]</p>

<h2>Kontakt</h2>
<p>E-Mail: <a href="mailto:[E-MAIL]">[E-MAIL]</a><br>
Telefon: [TELEFON]</p>

<h2>Registereintrag</h2>
<p>Registergericht: Amtsgericht [ORT]<br>
Registernummer: HRB [NUMMER]</p>

<h2>Umsatzsteuer-ID</h2>
<p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [DE123456789]</p>

<!-- nur bei > 10 Beschäftigten Pflicht, sonst optional -->
<h2>Verbraucherstreitbeilegung</h2>
<p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
```

## Technik
- Echter Text, kein Bild, damit es auffindbar und barrierefrei ist. Spam-Schutz für die E-Mail-Adresse ist ok, solange sie für Menschen lesbar und klickbar bleibt.
- Eigene URL (`/impressum`), `noindex` ist erlaubt.
- Nicht hinter Login, Cookie-Banner oder Modal verstecken.
