# Prompt: Neugestaltung der Website "Berliner Yoga Team"

> Arbeits-Prompt für die Neuentwicklung von berlineryogateam.de als moderne,
> statische Website. Platzhalter in [eckigen Klammern] vor dem Start ausfüllen.

## Rolle & Ziel
Du bist erfahrener Webdesigner/-entwickler. Baue die bestehende WordPress-Seite
berlineryogateam.de als moderne, schlanke, statische Website neu — reines HTML5,
modernes CSS, minimal JavaScript. Kein WordPress, kein schweres Framework.
Die Seite soll modern und hochwertig wirken, aber den ruhigen, klaren,
vertrauenswürdigen Charakter und die Markenidentität der bestehenden Seite bewahren.

## Zielgruppe
Erwachsene jeden Alters in Berlin (v.a. Nordbezirke Reinickendorf, Hermsdorf,
Frohnau, Heiligensee + Tiergarten), die Hatha-/Viniyoga suchen — viele ältere
Menschen. Daher höchste Priorität: sehr gute Lesbarkeit, große Schrift, ruhiges
Design, einfache Bedienung, barrierearm.

## Markenidentität (vom Bestand übernehmen)
- Akzentfarbe: #eb532a (warmes Orange-Rot) — sparsam & gezielt einsetzen.
- Textfarbe: #333333 auf weißem/sehr hellem Grund.
- Ergänzende ruhige, natürliche Töne (warmes Grau #848484, sanfte Naturtöne)
  passend zu Yoga ergänzen.
- Schriften: Noto Sans (Fließtext) + Noto Serif (Überschriften) — vertraut und
  sehr gut lesbar. WICHTIG: selbst hosten (siehe Datenschutz), nicht von Google laden.
- Logo des Berliner Yoga Teams weiter verwenden (vorhandene Logodatei).

## Wichtigste Designänderungen ggü. der alten Seite
1. SCHRIFT DEUTLICH GRÖSSER: Fließtext mind. 18px (alt: 13px!), Navigation
   mind. 16px, nichts unter 14px (alt: Impressum 8px). Großzügige Zeilenhöhe
   (ca. 1.6) und viel Weißraum.
2. "KREISE"-MOTIV modern aufgreifen: In der alten Seite hatte jeder Menüpunkt
   ein rundes Icon-Bild (80×80px). Dieses Kreis-Motiv als modernes, dezentes
   Stilelement zur Gliederung der Sektionen/Navigation neu interpretieren
   (z.B. kreisförmige Bild-/Icon-Akzente, runde Foto-Ausschnitte).
3. RESPONSIVE, mobile-first: Die alte feste Seitenleiste (36% links) durch ein
   modernes, responsives Layout ersetzen — am Desktop gern weiterhin mit
   seitlicher Navigation/Logo, auf Mobil sauberes Hamburger- oder Stack-Menü.

## Seitenstruktur (Reihenfolge & Inhalte vom Bestand)
1. Startseite — Begrüßung ("Herzlich Willkommen"), Yogaverständnis in Kürze,
   klare Wege zu Angeboten + deutlicher Call-to-Action "Kontakt/Anmeldung".
   Desikachar-Zitat als ruhiges Gestaltungselement.
2. Unser Yogaverständnis (Viniyoga-Prinzipien)
3. Yoga in der Gruppe
4. Yoga Einzelunterricht
5. Team / Kontakt — zwei Lehrerinnen (Ausbildung Berliner Yoga Zentrum,
   BDY-Mitglieder). NEUE Fotos von Schaukje und [Name Mutter] → Platzhalter.
   NEUER ABSCHNITT: "Vivi" mit eigenem Angebot → Platzhalter (Inhalt folgt).
6. Kurse / Preise — Unterrichtszeiten/-orte; Hinweis: Bezuschussung durch
   gesetzliche Krankenkassen (Prävention).
7. Aktuelles / Links
8. Rechtliches: Impressum / Datenschutzerklärung / Cookie-Richtlinie (EU)

## Inhalte
- Übernimm die echten Texte von berlineryogateam.de, aber KÜRZE und straffe sie:
  prägnanter, weniger Fließtext, mehr Struktur durch Überschriften & Aufzählungen.
- Wo neue Inhalte fehlen (Vivi-Angebot, neue Fotos): klar markierte Platzhalter
  mit <!-- TODO --> setzen, leicht ersetzbar.

## Kontakt / Anmeldung (Kernwunsch!)
- Gut sichtbares Kontakt-/Anmeldeformular: Name, E-Mail, Telefon (optional),
  gewünschtes Angebot (Auswahl), Nachricht. Absenden schickt eine E-Mail an das
  Team. Server-lose Lösung (z.B. Formspree / Netlify Forms) — Anbieter als
  leicht austauschbarer Platzhalter; KEINE Cookies setzen.
- Zusätzlich Call-to-Action-Button "Jetzt anmelden / Kontakt" prominent auf der
  Startseite und im Menü.
- Telefonnummer und E-Mail weiterhin direkt anzeigen (E-Mail gegen Spam schützen).

## SEO (vollständig umsetzen)
- Pro Seite individueller, sinnvoller <title> und aussagekräftige Meta-Description
  (mit lokalem Bezug, z.B. "Hatha Yoga in Berlin-Reinickendorf").
- Saubere Überschriften-Hierarchie (genau ein <h1> pro Seite, logische h2/h3).
- Strukturierte Daten (JSON-LD) vom Typ "LocalBusiness"/"HealthAndBeautyBusiness"
  bzw. "YogaStudio": Name, Adresse, Einzugsgebiet, Öffnungs-/Kurszeiten,
  Telefon, E-Mail, Geo-Koordinaten — wichtig für lokale Google-Suche & Maps.
- Open-Graph- und Twitter-Card-Meta-Tags für schöne Vorschau beim Teilen.
- Canonical-Tags, sprechende URLs, sinnvolle interne Verlinkung.
- sitemap.xml und robots.txt erzeugen.
- Aussagekräftige alt-Texte für alle Bilder; Dateinamen mit Keywords.
- Schnelle Ladezeiten / gute Core Web Vitals (siehe Technik).

## Datenschutz / Cookies (Ziel: KEIN Cookie-Banner nötig)
Die alte Seite nutzte das Plugin Complianz mit Cookie-Banner (Kategorien
Statistik & Marketing). Bei der neuen statischen Seite vermeiden wir das:
- Schriften, Icons, Skripte ausschließlich SELBST hosten (keine Google Fonts,
  keine CDNs, die IP-Adressen an Dritte übertragen).
- KEIN Tracking / kein Analytics mit Cookies (falls Statistik gewünscht: nur
  cookielose, datenschutzfreundliche Lösung wie self-hosted Plausible/Matomo
  im anonymisierten Modus — vorher absprechen).
- Keine direkt eingebetteten Drittanbieter (Google Maps, YouTube): entweder
  weglassen, statisch verlinken, oder als "2-Klick"-Lösung mit lokalem Vorschaubild.
- Ergebnis: rechtlich notwendige, technische Dateien nur — dann ist KEIN
  Consent-Banner erforderlich. Datenschutzerklärung & Impressum trotzdem
  vollständig pflegen (DSGVO/§5 DDG): Verantwortliche, Kontaktdaten, Hosting,
  Formular-Dienstleister, Rechte der Nutzer.

## Technik & Qualität
- Semantisches HTML5, modernes CSS (Custom Properties, Flexbox/Grid),
  JavaScript nur wo nötig. Keine schweren Abhängigkeiten.
- Bilder optimiert: WebP/AVIF, responsive srcset, lazy-loading, korrekte
  Breiten/Höhen gegen Layout-Shift.
- Performance/Core Web Vitals im Blick (LCP, CLS, INP).
- Barrierearmut (WCAG-orientiert): ausreichende Kontraste, Alt-Texte,
  Tastaturbedienung, sichtbarer Fokus, semantische Landmarks,
  "Zum Inhalt springen"-Link, korrekte ARIA nur wo nötig.
- Favicon/Touch-Icons (vorhanden) einbinden; Web-Manifest.
- 404-Seite, sinnvolle Dateistruktur (z.B. /index.html, /css/, /js/, /img/,
  /fonts/), damit spätere Pflege einfach ist.

## Arbeitsweise
- Frage bei Unklarheiten nach, bevor du Annahmen triffst.
- Liefere ZUERST das Layout-/Design-Konzept anhand EINER Beispielseite
  (Startseite) zur Abnahme. Baue erst nach Freigabe die restlichen Seiten.
- Halte den Code sauber, kommentiert und gut wartbar.

---

## Offene Punkte / vor dem Start klären
- [x] Lehrerinnen aus altem Impressum: Gabriella Stramaglia (1.) und Schaukje Könning (2.) — Mutter = Gabriella (bestätigen)
- [x] Kontaktdaten aus altem Impressum übernommen: Tel. 030 60958075, Fax 030 40104048, gabriella@/schaukje@berlineryogateam.de
- [x] Impressum/Datenschutz/Cookie mit echten Daten gefüllt; Hoster = STRATO AG
- [x] SEO umgesetzt (Titel/Description, Canonical, Open Graph, LocalBusiness-JSON-LD, sitemap.xml, robots.txt)
- [ ] ACHTUNG: "USt-IdNr." im alten Impressum ist eigentlich eine STEUERNUMMER (17/282/61195) – sollte NICHT öffentlich stehen, prüfen/entfernen
- [x] BYT-Logo + Favicon eingebaut, Portraits (Gabriella/Schaukje) gesetzt, „im fokus."-Logo verlinkt, runde Akzent-Bilder in Seitenköpfen (aus WP-Bildern in website/img/)
- [ ] Entscheiden: runde Natur-Akzentbilder behalten oder gegen eigene Fotografie tauschen
- [ ] Echte Website-URL des Instituts „im fokus." im Link ergänzen (aktuelles-und-links.html)
- [x] Vivis Angebot: Text (aus echten Infos) + Foto (img/vivi.png) eingebaut
- [x] Team-Seite umstrukturiert: Übersicht mit 3 verlinkten Profilen + Gesamt-Kursplan + allgemeines Formular mit Empfänger-Auswahl
- [x] Eigene Unterseite pro Lehrerin (lehrerin-gabriella/-schaukje/-vivi.html): Bio, eigener Kursplan, Formular nur an diese Person
- [ ] E-Mail-Adresse für Vivien ergänzen (aktuell nur über Formular/Telefon erreichbar)
- [ ] Bios von Gabriella & Schaukje von ihnen selbst erweitern lassen (aktuell knappe, faktische Kurztexte mit TODO)
- [ ] Optional: neues gemeinsames Team-Foto fürs Hero (statt Wasserfall-Bild)
- [ ] Kurszeiten/-orte und Preise auf Aktualität prüfen
- [ ] Webdesign-Angabe im Impressum für neue Seite ergänzen
- [ ] Formular-Dienst einrichten (z.B. Formspree) + in Datenschutz konkretisieren
- [ ] Schriften selbst hosten (statt Google Fonts) für Cookie-Freiheit
- [ ] Hosting/Deployment der neuen statischen Seite (Domain bleibt)
