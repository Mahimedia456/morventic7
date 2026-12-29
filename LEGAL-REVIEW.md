# Morventic Remarketing | Freigabeprotokoll

Arbeitsfassung für die Geschäftsleitung und die rechtliche Prüfung. Keine verbindlichen AGB.

## Impressum und Datenschutz

- Vollständigen Namen oder Firmierung samt Rechtsform und ladungsfähige Anschrift bestätigen. VITE_OWNER und VITE_ADDRESS im Vercel-Projekt eintragen. Falls einschlägig VITE_REPRESENTATIVE und VITE_REGISTER mit Registergericht und Nummer ergänzen. Weitere anwendbare Pflichtangaben prüfen. USt-IdNr. vor Freigabe bestätigen. Private Steuerdaten bleiben unveröffentlicht.
- Beide öffentlichen E-Mail-Adressen, die WhatsApp-Nummer und die Zuständigkeit für das externe Empfangspostfach verifizieren. Berechtigungen, Löschung, Vertretung und Vertraulichkeit für eingehende Bestandslisten dokumentieren.
- Vercel, Stackmail und ggf. Logistikpartner erfassen. Rollen, Auftragsverarbeitung, Datenstandorte, Drittlandgarantien, Protokollfristen und Löschregeln klären. Angaben in src/Legal.jsx in allen Sprachen anpassen. Datenschutzbeauftragten falls erforderlich benennen. Testanfrage nach Kontrolle entfernen.
- Zertifikate nur für vorab bestätigte und erfolgreich durchgeführte Löschungen ausstellen. Verfahren, Gerätezuordnung, Nachweismuster und Umgang mit nicht löschbaren Medien intern bestätigen.

## B2B-Vertragsunterlagen zur Abstimmung

1. Anfragen dienen der Angebotserstellung. Vertragsparteien, Vertretungsbefugnis und Zeitpunkt des Vertragsschlusses ausdrücklich festlegen.
2. Je Posten Stückzahl, Serien oder Modellgruppen, Ausstattung, Gebrauchszustand, Funktionsprüfung und Abweichungen im Angebot festhalten. Eigentumsnachweis und Freigabe von Leasingware vor Übernahme prüfen.
3. Nettopreis, Steuern, Fälligkeit, Abholung, Verpackung, Fracht, Übergabe und Gefahrübergang individuell festlegen. Für Exportgeschäfte zusätzlich Zielland, Dokumente und Ausfuhrfähigkeit prüfen.
4. Bei Datenträgern Zuständigkeiten, Löschauftrag und Nachweise vor Abholung vereinbaren. Bei fehlgeschlagener Löschung betroffene Medien sperren und weitere Schritte schriftlich abstimmen.
5. Mängelanzeige, Gewährleistung, Haftung und Gerichtsstand vor Verwendung fachlich prüfen. Erst nach Entscheidung über die Einbeziehung von AGB eine genehmigte Fassung veröffentlichen.

## Freigabe

Überarbeitete Texte in src/Legal.jsx prüfen und Entwurfshinweise erst danach entfernen. SITE_URL auf die bestätigte HTTPS-Domain setzen. BUSINESS_REVIEWED, LEGAL_REVIEWED und CERTIFICATE_REVIEWED erst nach Freigabe auf true setzen. VITE_LIVE_FORMS=true für die Freigabeprüfung beibehalten. npm run release:check prüft die Konfiguration. Die Live-Formulare sind bereits unabhängig von der Indexierung aktiv.

Quellen zur Prüfung

- https://www.gesetze-im-internet.de/ddg/__5.html
- https://eur-lex.europa.eu/eli/reg/2016/679/oj
