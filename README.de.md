> **Sprachen:** [English](./README.md) · **Deutsch** · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma Mehrsprachigkeits-, Textlängen-, RTL- & Engineering-i18n-Checkliste

Halten Sie Figma-Layouts und produktiven i18n-Code synchron — ganz ohne Cloud-Lokalisierungs-SaaS für $200/Monat. Klonen Sie lokalisierte Frames mit Auto-Fit-Überlaufschutz, spiegeln Sie Arabisch/Hebräisch als RTL und synchronisieren Sie i18next, iOS, Android oder Flutter direkt in Git-PRs.

- **Interaktiver Prüfer (kostenlos, ohne Anmeldung, 12 Sprachen):** [Textexpansions-Rechner](https://www.hldlens.com/de/tools/ui-text-expansion-checker)
- **Maschinenlesbare Datensätze:** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Schritt-für-Schritt-Anleitung:** [Lokalisierung & Git-PR](https://www.hldlens.com/de/guides/figma-localization-git-pr)

---

## 1. UI-Textausdehnung im Vergleich zum Englischen (12 Sprachen)

Kurze englische UI-Begriffe wachsen im Deutschen, Französischen oder Polnischen deutlich stärker als lange Absätze. Plane Auto-Layout-Buttons und Tabs nach der Spalte **Kurz (1–10 Zeichen)**.

| Locale | Sprache | Richtung | Kurz (1–10 Z.) | Mittel (11–20 Z.) | Lang (>20 Z.) |
| --- | --- | --- | --- | --- | --- |
| `de` | **Deutsch (German)** | LTR | **+60%** | +48% | +35% |
| `pl` | **Polski (Polish)** | LTR | **+48%** | +38% | +28% |
| `fr` | **Français (French)** | LTR | **+45%** | +35% | +25% |
| `es` | **Español (Spanish)** | LTR | **+43%** | +34% | +25% |
| `pt-BR` | **Português (Brazil)** | LTR | **+38%** | +30% | +22% |
| `nl` | **Nederlands (Dutch)** | LTR | **+32%** | +25% | +18% |
| `ar` | **العربية (Arabic)** | RTL | **+33%** | +25% | +18% |
| `he` | **עברית (Hebrew)** | RTL | **+15%** | +10% | +5% |
| `ja` | **日本語 (Japanese)** | LTR | **-7%** | -11% | -15% |
| `ko` | **한국어 (Korean)** | LTR | **-12%** | -15% | -18% |
| `zh-CN` | **简体中文 (Simplified Chinese)** | LTR | **-38%** | -40% | -42% |
| `zh-TW` | **繁體中文 (Traditional Chinese)** | LTR | **-36%** | -38% | -40% |

### Überlauf-Schwellenwerte nach UI-Komponente

| UI-Komponente | Prüfen | Überlauf-Risiko |
| --- | --- | --- |
| **Tabs / Segmented Controls** | `+12%` (1,12×) | `+26%` (1,26×) |
| **Buttons / CTAs** | `+15%` (1,15×) | `+32%` (1,32×) |
| **Formular-Labels** | `+22%` (1,22×) | `+40%` (1,40×) |
| **Überschriften** | `+25%` (1,25×) | `+45%` (1,45×) |

---

## 2. RTL-Spiegelungsregeln für Arabisch & Hebräisch

| UI-Element | In RTL spiegeln? | Regel |
| --- | --- | --- |
| Horizontales Auto Layout (Navigation, Karten, Formulare) | **Ja** | Primäre Elemente und Icons wandern an den rechten Rand |
| Linksbündige Texte & Labels | **Ja** | Rechtsbündig ausrichten; zentrierte Titel bleiben zentriert |
| Richtungspfeile, Chevrons, Fortschrittsbalken | **Ja** | Vorwärts zeigt im RTL nach links |
| Mediensteuerung (Play, Pause, Zeitleiste) | **Nein** | Wiedergabesteuerung bleibt weltweit links-nach-rechts |
| Logos, Uhren, Häkchen, Telefonnummern, URLs, Code | **Nein** | LTR-Ausrichtung beibehalten |

---

## 3. Übersicht der Engineering-i18n-Formate

| Plattform | Standardformat | Platzhalter | Pluralformen |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` oder ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog Plurals |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **Übersetzungs-Tools (TMS)** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | Quell-/Zieleinheiten |

---

## 4. Lokalisierungs- & Git-PR-Workflow in Figma

1. **Layout-Grenzen vor der Übersetzung unter Stress testen** — Nutzen Sie CopyParcels kostenlose 1-Frame-Pseudo-Lokalisierung, die Prüfung Longest Text sowie EAA-Prüfungen für 125%–200% Zoom & Alt Text direkt in Figma, um zu enge Buttons frühzeitig aufzuspüren.
2. **Mehrsprachige Frames klonen & Figma String Variables synchronisieren** — Importieren Sie XLSX oder XLIFF 1.2/2.0, um lokalisierte Frames mit Auto-Fit-Schriftvorgaben zu klonen, Arabisch/Hebräisch per RTL-Spiegelung anzupassen, mit dem Virtual Locale Switcher zu prüfen oder Figma String Variables bidirektional zu aktualisieren.
3. **QA durchführen: 10-Punkte-Audit, 12-Sprachen-Rechtschreibprüfung & Terminologie** — Prüfen Sie Textüberlauf, Platzhalter, ungebundene hartcodierte Texte und Markenterminologie — oder nutzen Sie BYOK-KI-Umschreibung mit Brand-Voice-Leitplanken.
4. **Saubere i18n-Dateien direkt in GitHub- oder GitLab-PRs pushen** — Exportieren oder ziehen Sie i18next JSON, Android XML, iOS .strings/.xcstrings sowie Flutter .arb und erstellen Sie bidirektionale GitHub/GitLab-Pull/Merge-Requests direkt von Ihrem Rechner aus.

> Local-First & ohne Figma OAuth: Scans, Diffs, Offline-OCR und Exporte laufen lokal direkt in Figma Desktop. Ihre Texte, Tabellen und optionalen BYOK-KI-Schlüssel werden niemals auf HLDLens-Server hochgeladen.

---

## 5. Funktions- & Preisvergleich

Vergleichen Sie, was ein CopyParcel-Platz bietet, gegenüber $29/Monat ($299/Jahr) oder getrennten Abos für Sync, Review und Lokalisierung.

| Funktion | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Pro-Monatspreis (pro Platz) | $14.90 / Monat (inkl. anfallender Steuern) | $29 / Monat (gelisteter Standardpreis) |
| Pro-Jahrespreis (pro Platz) | $142.80 / Jahr ($11.90/Monat, inkl. Steuern + 1 Bonusmonat = 13 Monate im 1. Jahr) | $299 / Jahr (gelisteter Standardpreis) |
| Dauerhaft kostenlose Tools & Testversion | Unbegrenztes Suchen & Ersetzen, Copy Workspace, 16 //fake.*-Generatoren, 10 schreibgeschützte Audits, 1-Frame-Pseudo-Lokalisierung, 2-Frame-Review-HTML + 6 volle Pro-Testläufe | Begrenzte Pro-Testläufe |
| Bidirektionale Datensynchronisierung | CSV, XLSX, lokale ZIP-Bilder, Google Sheets, Notion, Airtable & JSON-REST-APIs (Text, Markdown, Bild-/SVG-Füllungen, Varianten & Sichtbarkeit) | CSV- / XLSX- / JSON- / DOCX-Textexport & Re-Import |
| Interaktives visuelles Offline-Review-HTML | Eigenständiges Offline-HTML, in dem Kundschaft und PMs Texte direkt auf den Screens ohne Figma-Platz bearbeiten + Multi-Reviewer-JSON-Merge & Copy Changelog | Tabellen- und Dokument-Review-Workflows |
| Lokalisierung, Auto-Fit & String Variables | XLSX/XLIFF-Klonen, Longest Text, Auto-Fit-Überlaufschutz, bidirektionale String Variables, Virtual Locale Switcher, ASO-Screenshots & Arabisch/Hebräisch RTL | XLIFF- / CSV-Lokalisierungsworkflows |
| Engineering-i18n & Git-PRs | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + direkter GitHub/GitLab-PR/MR-Sync | JSON- / CSV- / XLIFF-Exporte |
| Offline-OCR, EAA-Konformität & Produktion | Offline-OCR für 8 Sprachen, EAA-Prüfungen für 125%–200% Zoom & Alt Text, 12-Sprachen-Rechtschreibprüfung, BYOK-KI-Umschreibung, CMYK-Druck-PDF, Tabellen & 9 Vektordiagramme | Rechtschreibprüfung & Dokumentexporte |
| Aktivierung & Oberflächensprachen | Kein Figma OAuth (Schlüssel direkt einfügen) · 12 offizielle UI-Sprachen | Englische UI |

*Die Wettbewerberpreise spiegeln öffentlich gelistete Standardtarife zum Zeitpunkt der Erstellung wider und können sich ändern. Die Verfügbarkeit von Funktionen in CopyParcel hängt vom Tarif, dem Editor-Host und den Eingabedaten ab.*

---

## 6. Häufige Fragen (FAQ)

### Welche Lokalisierungsformate für die Entwicklung werden unterstützt?

CopyParcel unterstützt den bidirektionalen Import und Export für i18next JSON, Android XML, iOS .strings und .xcstrings, Flutter .arb sowie XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown und DOCX.

### Lassen sich damit auch lokalisierte App-Store- / ASO-Screenshots sauber erstellen?

Ja. Nutzen Sie den Virtual Locale Switcher und das mehrsprachige Klonen mit Auto-Fit für lokalisierte ASO-Frames — und kombinieren Sie CopyParcel mit FrameParcel für den Stapel-Export komprimierter PNG/WebP/AVIF-Sets nach Sprachordnern.

### Speichert CopyParcel meinen GitHub/GitLab-Token oder KI-API-Schlüssel?

Nein. Tokens und optionale BYOK-KI-Schlüssel bleiben lokal und kommunizieren direkt von Ihrem Gerät aus mit GitHub, GitLab oder Ihrem gewählten KI-Anbieter.

---

## 7. Weitere kostenlose Ressourcen

- [Textexpansions-Rechner](https://www.hldlens.com/de/tools/ui-text-expansion-checker)
- [Offline-Review-HTML](https://www.hldlens.com/de/guides/figma-offline-review-html)
- [Sheets & Notion Sync](https://www.hldlens.com/de/guides/figma-sheets-notion-sync)
- [vs. CopyDoc](https://www.hldlens.com/de/compare/copydoc)
- [CopyParcel (Deutsch)](https://www.hldlens.com/de/copyparcel) · [FrameParcel (Deutsch)](https://www.hldlens.com/de/frameparcel)

## Lizenz

Die Referenztabellen und Datensätze in diesem Repository stehen unter [CC0 1.0 Universal](./LICENSE) gemeinfrei zur Verfügung.
