> **Langues:** [English](./README.md) · [Deutsch](./README.de.md) · **Français** · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Check-list Figma : expansion de texte UI, RTL et formats i18n multi-langues

Gardez vos maquettes Figma et votre code i18n de production alignés sans SaaS cloud à $200/mois. Clonez vos frames localisées avec prévention de débordement Auto-Fit, inversez l’arabe/hébreu en RTL et synchronisez i18next, iOS, Android ou Flutter directement vers des PR Git.

- **Vérificateur interactif (gratuit, sans inscription, 12 langues):** [Calculateur d’expansion UI](https://www.hldlens.com/fr/tools/ui-text-expansion-checker)
- **Jeux de données (CSV / JSON):** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Guide étape par étape:** [Localisation & PR Git](https://www.hldlens.com/fr/guides/figma-localization-git-pr)

---

## 1. Taux d’expansion du texte UI par rapport à l’anglais (12 langues)

Les libellés courts en anglais s’allongent bien plus fortement en allemand, français ou espagnol que les paragraphes longs. Dimensionnez boutons et onglets Auto Layout selon la colonne **Court (1–10 car.)**.

| Locale | Langue | Direction | Court (1–10 car.) | Moyen (11–20 car.) | Long (>20 car.) |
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

### Seuils de risque de débordement par composant

| Composant UI | À surveiller | Risque de débordement |
| --- | --- | --- |
| **Onglets / Segmented Controls** | `+12%` (1,12×) | `+26%` (1,26×) |
| **Boutons / CTA** | `+15%` (1,15×) | `+32%` (1,32×) |
| **Libellés de formulaire** | `+22%` (1,22×) | `+40%` (1,40×) |
| **Titres / En-têtes** | `+25%` (1,25×) | `+45%` (1,45×) |

---

## 2. Règles de mise en miroir RTL (arabe et hébreu)

| Élément UI | Inverser en RTL ? | Règle |
| --- | --- | --- |
| Auto Layout horizontal (barres, cartes, formulaires) | **Oui** | Les éléments principaux passent à droite |
| Textes et libellés alignés à gauche | **Oui** | Aligner à droite ; garder les titres centrés |
| Icônes directionnelles (flèches, chevrons, progression) | **Oui** | Avancer pointe vers la gauche en RTL |
| Commandes multimédia (lecture, pause, barre vidéo) | **Non** | La lecture reste de gauche à droite |
| Logos, horloges, coches, téléphones, URL, code | **Non** | Conserver la direction LTR |

---

## 3. Référence des formats i18n d’ingénierie

| Plateforme | Format standard | Variables | Pluriels |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` ou ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / Traducteurs** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | Unités source/cible |

---

## 4. Flux de localisation et PR Git dans Figma

1. **Testez les limites de mise en page avant de traduire** — Lancez la pseudo-localisation gratuite sur 1 frame, le contrôle Longest Text et les vérifications EAA zoom 125%–200% & Alt Text directement dans Figma pour repérer tôt les boutons trop serrés.
2. **Clonez les frames multi-langues & synchronisez les Figma String Variables** — Importez du XLSX ou XLIFF 1.2/2.0 pour cloner des frames localisées avec préréglages de police Auto-Fit, basculez les écrans arabe/hébreu en miroir RTL, prévisualisez via Virtual Locale Switcher ou mettez à jour les Figma String Variables dans les deux sens.
3. **Exécutez la QA : Audit 10 points, Correcteur 12 langues & Terminologie** — Détectez débordements de texte, variables/placeholders, textes codés en dur non liés et écarts terminologiques — ou utilisez la réécriture IA BYOK avec garde-fous Brand Voice.
4. **Poussez des fichiers i18n propres directement dans des PR GitHub ou GitLab** — Exportez ou récupérez i18next JSON, Android XML, iOS .strings/.xcstrings et Flutter .arb, et ouvrez des pull/merge requests bidirectionnelles GitHub/GitLab directement depuis votre machine.

> Local-first & sans Figma OAuth : l’analyse, les diffs, l’OCR hors ligne et les exports s’exécutent localement dans Figma Desktop. Vos textes, feuilles de calcul et clés IA BYOK optionnelles ne sont jamais envoyés sur les serveurs HLDLens.

---

## 5. Comparatif des fonctionnalités et tarifs

Comparez ce qu’un poste CopyParcel couvre face à un tarif de $29/mois ($299/an) ou au cumul d’abonnements séparés pour la synchro, la relecture et la localisation.

| Capacité | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Tarif Pro mensuel (par poste) | $14.90 / mois (taxes applicables incluses) | $29 / mois (tarif public affiché) |
| Tarif Pro annuel (par poste) | $142.80 / an ($11.90/mois, taxes incluses + 1 mois offert = 13 mois la 1re année) | $299 / an (tarif public affiché) |
| Outils gratuits à vie & essai | Rechercher & Remplacer illimité, Copy Workspace, 16 générateurs //fake.*, 10 audits en lecture seule, pseudo-l10n sur 1 frame, HTML de relecture sur 2 frames + 6 essais Pro complets | Essais Pro limités |
| Synchronisation bidirectionnelle de données | CSV, XLSX, images ZIP locales, Google Sheets, Notion, Airtable & API REST JSON (texte, Markdown, remplissages image/SVG, variantes & visibilité) | Export & réimport texte CSV / XLSX / JSON / DOCX |
| HTML de relecture visuelle interactif hors ligne | HTML hors ligne autonome permettant aux clients/PM d’éditer les textes directement sur les écrans sans licence Figma + fusion JSON multi-relecteurs & Copy Changelog | Workflows de relecture par tableur et document |
| Localisation, Auto-Fit & String Variables | Clonage XLSX/XLIFF, Longest Text, protection anti-débordement Auto-Fit, String Variables bidirectionnelles, Virtual Locale Switcher, captures ASO & RTL arabe/hébreu | Workflows de localisation XLIFF / CSV |
| i18n ingénierie & PR Git | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + synchro directe de PR/MR GitHub/GitLab | Exports JSON / CSV / XLIFF |
| OCR hors ligne, conformité EAA & production | OCR hors ligne 8 langues, contrôles EAA zoom 125%–200% & Alt Text, correcteur 12 langues, réécriture IA BYOK, PDF d’impression CMYK, tableaux & 9 graphiques vectoriels | Correcteur orthographique & exports documentaires |
| Activation & langues d’interface | Sans Figma OAuth (clé collée directement) · 12 langues officielles | Interface en anglais |

*Les tarifs concurrents reflètent les prix publics standards affichés au moment de la rédaction et peuvent évoluer. La disponibilité des fonctionnalités dans CopyParcel dépend de votre offre, de l’éditeur hôte et des données fournies.*

---

## 6. Questions fréquentes

### Quels formats de fichiers de localisation d’ingénierie sont pris en charge ?

CopyParcel prend en charge l’import/export bidirectionnel pour i18next JSON, Android XML, iOS .strings et .xcstrings, Flutter .arb, ainsi que XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown et DOCX.

### Puis-je produire proprement des captures App Store / ASO localisées ?

Oui. Utilisez le Virtual Locale Switcher et le clonage multi-langues avec Auto-Fit pour générer vos frames ASO localisées — puis associez FrameParcel pour exporter en lot des jeux PNG/WebP/AVIF compressés classés par dossier de langue.

### CopyParcel conserve-t-il mon jeton GitHub/GitLab ou ma clé API IA ?

Non. Les jetons et clés IA BYOK optionnelles restent locaux et dialoguent directement depuis votre appareil avec GitHub, GitLab ou le fournisseur IA choisi.

---

## 7. Ressources gratuites associées

- [Calculateur d’expansion UI](https://www.hldlens.com/fr/tools/ui-text-expansion-checker)
- [Relecture HTML hors ligne](https://www.hldlens.com/fr/guides/figma-offline-review-html)
- [Sync Sheets & Notion](https://www.hldlens.com/fr/guides/figma-sheets-notion-sync)
- [vs CopyDoc](https://www.hldlens.com/fr/compare/copydoc)
- [CopyParcel (Français)](https://www.hldlens.com/fr/copyparcel) · [FrameParcel (Français)](https://www.hldlens.com/fr/frameparcel)

## Licence

Les tableaux de référence et jeux de données de ce dépôt sont dédiés au domaine public sous licence [CC0 1.0 Universal](./LICENSE).
