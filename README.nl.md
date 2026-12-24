> **Talen:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · **Nederlands** · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma meertalige UI-tekstexpansie-, RTL- & engineering-i18n-checklist

Houd Figma-lay-outs en productie-i18n-code gelijk op zonder cloud-lokalisatie-SaaS van $200/maand. Kloon gelokaliseerde frames met Auto-Fit-overlooppreventie, spiegel Arabisch/Hebreeuws RTL en synchroniseer i18next, iOS, Android of Flutter rechtstreeks naar Git-PR’s.

- **Interactieve checker (gratis, zonder account, 12 talen):** [Tekstexpansie-checker](https://www.hldlens.com/nl/tools/ui-text-expansion-checker)
- **Machineleesbare datasets (CSV / JSON):** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Stapsgewijze handleiding:** [Lokalisatie & Git PR](https://www.hldlens.com/nl/guides/figma-localization-git-pr)

---

## 1. UI-tekstexpansie ten opzichte van Engels (12 talen)

Korte Engelse labels groeien procentueel veel harder dan lange alinea’s. Houd bij knoppen en tabbladen in Auto Layout rekening met de kolom **Kort (1–10 tekens)**.

| Locale | Taal | Richting | Kort (1–10 tek.) | Middel (11–20 tek.) | Lang (>20 tek.) |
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

### Overloopdrempels per UI-component

| UI-component | Opletten | Overlooprisico |
| --- | --- | --- |
| **Tabs / Segmented Controls** | `+12%` (1,12×) | `+26%` (1,26×) |
| **Knoppen / CTA’s** | `+15%` (1,15×) | `+32%` (1,32×) |
| **Formulierlabels** | `+22%` (1,22×) | `+40%` (1,40×) |
| **Koppen / Titels** | `+25%` (1,25×) | `+45%` (1,45×) |

---

## 2. RTL-spiegelregels voor Arabisch & Hebreeuws

| UI-element | Spiegelen in RTL? | Richtlijn |
| --- | --- | --- |
| Horizontale Auto Layout (navigatie, kaarten, formulieren) | **Ja** | Primaire acties en iconen verplaatsen naar rechts |
| Links uitgelijnde tekst & labels | **Ja** | Rechts uitlijnen; gecentreerde koppen blijven gecentreerd |
| Richtingsiconen (pijlen, chevrons, voortgangsbalken) | **Ja** | Vooruit wijst naar links in RTL |
| Mediabediening (play, pauze, tijdlijn) | **Nee** | Mediabediening blijft wereldwijd van links naar rechts |
| Logo’s, klokken, vinkjes, telefoonnummers, URL’s, code | **Nee** | LTR-richting behouden |

---

## 3. Overzicht van engineering-i18n-formaten

| Platform | Standaardformaat | Placeholders | Meervouden |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` of ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / Vertalers** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | Bron-/doeleenheden |

---

## 4. Lokalisatie- & Git-PR-workflow in Figma

1. **Stresstest lay-outlimieten vóór het vertalen** — Draai CopyParcels gratis 1-frame pseudo-lokalisatie, Longest Text-controle en EAA 125%–200% zoom & Alt Text-nalevingscontroles rechtstreeks in Figma om krappe knoppen vroeg te signaleren.
2. **Kloon meertalige frames & synchroniseer Figma String Variables** — Importeer XLSX of XLIFF 1.2/2.0 om gelokaliseerde frames met Auto-Fit-lettertypepresets te klonen, draai Arabische/Hebreeuwse schermen om met RTL-spiegeling, bekijk met Virtual Locale Switcher of werk Figma String Variables in twee richtingen bij.
3. **Voer QA uit: 10-punts audit, 12-talige spellingcontrole & terminologie** — Controleer tekstoverloop, placeholders, niet-gekoppelde hardcoded teksten en merkterminologie — of gebruik bring-your-own-key (BYOK) AI-herschrijven met Brand Voice-richtlijnen.
4. **Push schone i18n-bestanden rechtstreeks naar GitHub- of GitLab-PR’s** — Exporteer of haal i18next JSON, Android XML, iOS .strings/.xcstrings en Flutter .arb op en open tweerichtings GitHub/GitLab pull/merge requests rechtstreeks vanaf je eigen computer.

> Local-first & zonder Figma OAuth: scannen, diffs, offline OCR en exports draaien lokaal in Figma Desktop. Je teksten, spreadsheets en optionele BYOK-AI-sleutels worden nooit naar HLDLens-servers geüpload.

---

## 5. Functie- & prijsvergelijking

Vergelijk wat één CopyParcel-licentie biedt tegenover $29/maand ($299/jaar) of losse abonnementen voor synchronisatie, review en lokalisatie.

| Mogelijkheid | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Pro-maandprijs (per licentie) | $14.90 / mnd (inclusief geldende belastingen) | $29 / mnd (gepubliceerd standaardtarief) |
| Pro-jaarprijs (per licentie) | $142.80 / jr ($11.90/mnd, incl. belastingen + 1 bonusmaand = 13 mnd in jaar 1) | $299 / jr (gepubliceerd standaardtarief) |
| Voor altijd gratis tools & proefruns | Onbeperkt Zoeken & Vervangen, Copy Workspace, 16 //fake.*-generators, 10 alleen-lezen audits, 1-frame pseudo-l10n, 2-frame review-HTML + 6 volledige Pro-proefruns | Beperkte Pro-proefversies |
| Tweerichtingssynchronisatie van data | CSV, XLSX, lokale ZIP-afbeeldingen, Google Sheets, Notion, Airtable & JSON REST API’s (tekst, Markdown, afbeelding/SVG-vullingen, varianten & zichtbaarheid) | CSV / XLSX / JSON / DOCX-tekstexport & herimport |
| Offline interactieve visuele review-HTML | Zelfstandige offline HTML waarin klanten/PM’s tekst rechtstreeks op schermen aanpassen zonder Figma-licentie + multi-reviewer JSON-merge & Copy Changelog | Spreadsheet- en documentreviewworkflows |
| Lokalisatie, Auto-Fit & String Variables | XLSX/XLIFF-klonen, Longest Text, Auto-Fit-overlooppreventie, tweerichtings String Variables, Virtual Locale Switcher, ASO-screenshots & Arabisch/Hebreeuws RTL | XLIFF / CSV-lokalisatieworkflows |
| Engineering i18n & Git-PR’s | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + directe GitHub/GitLab PR/MR-sync | JSON / CSV / XLIFF-exports |
| Offline OCR, EAA-naleving & productie | Offline 8-talige OCR, EAA 125%–200% zoom & Alt Text-controles, 12-talige spellingcontrole, BYOK AI-herschrijven, CMYK-drukwerk-pdf, tabellen & 9 vectordiagrammen | Spellingcontrole & documentexports |
| Activatie & interfacetalen | Geen Figma OAuth (sleutel direct plakken) · 12 officiële UI-talen | Engelse UI |

*Prijzen van concurrenten geven de openbaar gepubliceerde standaardtarieven op het moment van schrijven weer en kunnen wijzigen. Beschikbaarheid van functies in CopyParcel hangt af van je abonnement, editor-host en invoer.*

---

## 6. Veelgestelde vragen

### Welke i18n-bestandsformaten voor developers worden ondersteund?

CopyParcel ondersteunt tweerichtings import/export voor i18next JSON, Android XML, iOS .strings en .xcstrings, Flutter .arb, plus XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown en DOCX.

### Kan ik netjes gelokaliseerde App Store / ASO-screenshots maken?

Ja. Gebruik CopyParcels Virtual Locale Switcher en meertalig klonen met Auto-Fit voor gelokaliseerde ASO-frames — en combineer met FrameParcel om gecomprimeerde PNG/WebP/AVIF-sets per taalmap in batch te exporteren.

### Slaat CopyParcel mijn GitHub/GitLab-token of AI-API-sleutel op?

Nee. Tokens en optionele BYOK-AI-sleutels blijven lokaal en communiceren rechtstreeks vanaf jouw apparaat met GitHub, GitLab of je gekozen AI-provider.

---

## 7. Meer gratis bronnen

- [Tekstexpansie-checker](https://www.hldlens.com/nl/tools/ui-text-expansion-checker)
- [Offline review-HTML](https://www.hldlens.com/nl/guides/figma-offline-review-html)
- [Sheets & Notion-sync](https://www.hldlens.com/nl/guides/figma-sheets-notion-sync)
- [vs CopyDoc](https://www.hldlens.com/nl/compare/copydoc)
- [CopyParcel (Nederlands)](https://www.hldlens.com/nl/copyparcel) · [FrameParcel (Nederlands)](https://www.hldlens.com/nl/frameparcel)

## Licentie

De referentietabellen en datasets in deze repository vallen onder het publieke domein via [CC0 1.0 Universal](./LICENSE).
