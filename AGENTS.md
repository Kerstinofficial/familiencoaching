# Hinweise für KI-Assistenten (Claude, Codex, Copilot)

Diese Datei erklärt deinem KI-Assistenten, wie diese Website aufgebaut ist
und worauf er achten muss.

## Aufbau

Statische Website ohne Build-Schritt: HTML, CSS, etwas JavaScript.

| Datei / Ordner | Inhalt |
|---|---|
| `index.html` | die Startseite mit allen Texten |
| `styles.css` | Farben, Schriften, Abstände (Farben oben in `:root`) |
| `script.js` | kleine Effekte |
| `assets/` | Bilder |
| `impressum/`, `datenschutz/` | Pflichtseiten |
| `.github/`, `AGENTS.md`, `CLAUDE.md`, `README.md` | Technik und Hinweise, werden **nicht** veröffentlicht, nicht ändern |

Alles andere im Repository wird bei jeder Änderung auf `main` automatisch
über GitHub Pages veröffentlicht.

## Regeln

- **Nur ändern, worum gebeten wurde.** Keine Umbauten nebenbei, kein
  Framework, keine zusätzlichen Programme.
- **Den Kopfbereich (`<head>`) nur auf ausdrückliche Bitte ändern.** Vor
  allem `<meta name="robots" content="noindex">` stehen lassen, bis die
  Seite auf ihrer echten Adresse live geht.
- Nach Änderungen an `styles.css` oder `script.js` in allen HTML-Dateien die
  Versionsnummer hochzählen (`styles.css?v=1` → `?v=2`).
- **Links relativ schreiben** (`impressum/`, nicht `/impressum/`), sonst
  funktionieren sie auf GitHub Pages nicht.
- **Keine externen Dienste einbinden** (Google Fonts, Karten, Videos,
  Statistik, Formulare) ohne ausdrückliche Bitte. Jeder davon muss in die
  Datenschutzerklärung.
- Bilder vor dem Einfügen verkleinern, möglichst unter 300 KB.
- **Impressum und Datenschutz** nur ändern, wenn ausdrücklich gewünscht.
  Die Links dorthin müssen auf jeder Seite erhalten bleiben.
- Seitenadressen nicht umbenennen.
- Das Repository ist **öffentlich**: Keine Passwörter, Zugangsdaten oder
  privaten Daten in Dateien schreiben. Texte mit `[Platzhalter]` sind noch
  zu ersetzen.

## Arbeitsweise

- Auf einem eigenen Branch arbeiten und einen Pull Request öffnen. Erst das
  Zusammenführen auf `main` veröffentlicht die Seite.
- Am Ende in einfachen Worten zusammenfassen, was geändert wurde, damit der
  Mensch es vor dem Freigeben prüfen kann.
