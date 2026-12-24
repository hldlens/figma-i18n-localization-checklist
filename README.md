> **Languages:** **English** · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma Multi-Locale UI Text Expansion, RTL & Engineering i18n Checklist

Keep Figma layouts and production i18n code in lockstep without $200/month cloud localization SaaS. Clone localized frames with Auto-Fit overflow prevention, mirror Arabic/Hebrew RTL, and sync i18next, iOS, Android, or Flutter straight to Git PRs.

- **Interactive Tool (free, no signup, 12 languages):** [UI Text Expansion Checker](https://www.hldlens.com/tools/ui-text-expansion-checker)
- **Machine-Readable Datasets:** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Step-by-Step Guide:** [Localization & Git PR](https://www.hldlens.com/guides/figma-localization-git-pr)

---

## 1. UI Text Expansion Multipliers vs English Source (12 Languages)

Short English labels (`"Edit"`, `"Share"`, `"Billing"`) expand far more sharply than long paragraphs. Budget Auto Layout containers for the **Short UI (1–10 chars)** column on buttons, badges, and tabs.

| Locale | Language | Direction | Short UI (1–10 chars) | Medium UI (11–20 chars) | Longer Copy (>20 chars) |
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

### Component Overflow Risk Thresholds

| UI Component | Watch | Overflow Risk |
| --- | --- | --- |
| **Tabs / Segmented Controls** | `+12%` (1.12×) | `+26%` (1.26×) |
| **Buttons / CTAs** | `+15%` (1.15×) | `+32%` (1.32×) |
| **Form Labels & Helper Text** | `+22%` (1.22×) | `+40%` (1.40×) |
| **Headings & Hero Titles** | `+25%` (1.25×) | `+45%` (1.45×) |

---

### Zero-Dependency i18n Overflow Risk CLI (Node.js 18+)

Scan any `i18next` JSON or Flutter `.arb` file (or a single string) for German/French/Polish/Arabic overflow risks right in your terminal or CI pipeline:

```bash
# Run on the included sample file
node scripts/check-i18n-expansion.mjs examples/sample-en.json

# Fail CI if any string exceeds overflow threshold for target locales
node scripts/check-i18n-expansion.mjs path/to/en.json --locales de,fr,pl,ar --fail-on-overflow

# Quick single-label check
node scripts/check-i18n-expansion.mjs --text "Save changes" --component button
```

---

## 2. Arabic & Hebrew RTL Mirroring Quick Rules

| UI Element | Mirror in RTL? | Guideline |
| --- | --- | --- |
| Horizontal Auto Layout rows (nav, forms, cards) | **Yes** | Primary actions, avatars, and leading icons move to the right edge |
| Left-aligned body copy & labels | **Yes** | Align right; keep intentionally centered headings centered |
| Directional icons (back/forward arrows, chevrons, progress) | **Yes** | Forward points left in RTL |
| Media playback icons (play, pause, scrubbers) | **No** | Media timelines stay left-to-right globally |
| Brand logos, clocks, checkmarks, phone numbers, URLs, code | **No** | Preserve LTR direction and bidi isolation |

---

## 3. Engineering i18n Format Reference

| Platform | Standard Format | Placeholders | Plurals |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` or ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog plurals |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / Translators** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | Source/target units |

---

## 4. Multi-Locale Localization & Git PR Workflow in Figma

1. **Stress-test layout limits before translating** — Run CopyParcel’s free 1-frame pseudo-localization, Longest Text check, and EAA 125%–200% zoom & Alt Text compliance checks right inside Figma to catch tight buttons early.
2. **Clone multi-locale frames & sync Figma String Variables** — Import XLSX or XLIFF 1.2/2.0 to clone localized frames with Auto-Fit font presets, flip Arabic/Hebrew screens with RTL mirroring, preview with Virtual Locale Switcher, or update Figma String Variables two ways.
3. **Run QA: 10-check Audit, 12-language Spell Check & Terminology** — Check text overflow, placeholders, unbound hardcoded strings, and brand terminology consistency — or use bring-your-own-key (BYOK) AI rewrite with Brand Voice guardrails.
4. **Push clean i18n files straight to GitHub or GitLab PRs** — Export or pull i18next JSON, Android XML, iOS .strings/.xcstrings, and Flutter .arb, and open bidirectional GitHub/GitLab pull/merge requests directly from your machine.

> Local-first & zero Figma OAuth: scanning, diffs, offline OCR, and exports run locally inside Figma Desktop. Your copy, spreadsheets, and optional BYOK AI keys are never uploaded to HLDLens servers.

---

## 5. Feature & Pricing Comparison

Compare what one CopyParcel seat covers vs paying $29/month ($299/year) or stacking separate sync, review, and localization subscriptions.

| Capability | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Pro monthly price (per seat) | $14.90 / mo (applicable taxes included) | $29 / mo (listed public rate) |
| Pro annual price (per seat) | $142.80 / yr ($11.90/mo, taxes included + 1 bonus month = 13 mo first year) | $299 / yr (listed public rate) |
| Free forever tools & trial | Unlimited Find & Replace, Copy Workspace, 16 //fake.* generators, 10 read-only audits, 1-frame pseudo-l10n, 2-frame review HTML + 6 full Pro trial runs | Limited Pro trials |
| Bidirectional data sync | CSV, XLSX, local ZIP images, Google Sheets, Notion, Airtable & JSON REST APIs (text, Markdown, image/SVG fills, variants & visibility) | CSV / XLSX / JSON / DOCX text export & re-import |
| Offline interactive visual review HTML | Standalone offline HTML where clients/PMs edit copy directly on screens with zero Figma seat + multi-reviewer JSON merge & Copy Changelog | Spreadsheet & document review workflows |
| Localization, Auto-Fit & String Variables | XLSX/XLIFF cloning, Longest Text, Auto-Fit overflow prevention, two-way String Variables, Virtual Locale Switcher, ASO screenshots & Arabic/Hebrew RTL | XLIFF / CSV localization workflows |
| Engineering i18n & Git PRs | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + direct GitHub/GitLab PR/MR sync | JSON / CSV / XLIFF exports |
| Offline OCR, EAA compliance & production | Offline 8-language OCR, EAA 125%–200% zoom & Alt Text checks, 12-language spell check, BYOK AI rewrite, CMYK print PDF, tables & 9 vector charts | Spell check & document exports |
| Activation & interface languages | No Figma OAuth (paste key directly) · 12 official UI languages | English UI |

*Competitor pricing reflects publicly listed standard rates at the time of writing and may change. Feature availability in CopyParcel depends on your plan, editor host, and input.*

---

## 6. FAQ

### Which engineering localization file formats are supported?

CopyParcel supports bidirectional import/export for i18next JSON, Android XML, iOS .strings and .xcstrings, Flutter .arb, plus XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown, and DOCX.

### Can I produce localized App Store / ASO screenshots cleanly?

Yes. Use CopyParcel’s Virtual Locale Switcher and multi-locale cloning with Auto-Fit to generate localized ASO frames — then pair with FrameParcel to batch-export compressed PNG/WebP/AVIF sets organized by locale folder.

### Does CopyParcel store my GitHub/GitLab token or AI API key?

No. Tokens and optional BYOK AI keys stay local and communicate directly from your device with GitHub, GitLab, or your chosen AI provider.

---

## 7. Related Free Resources

- [UI Text Expansion Checker](https://www.hldlens.com/tools/ui-text-expansion-checker)
- [Offline Review HTML](https://www.hldlens.com/guides/figma-offline-review-html)
- [Sheets & Notion Sync](https://www.hldlens.com/guides/figma-sheets-notion-sync)
- [vs CopyDoc](https://www.hldlens.com/compare/copydoc)
- [CopyParcel (English)](https://www.hldlens.com/copyparcel) · [FrameParcel (English)](https://www.hldlens.com/frameparcel)

## License

The reference tables and datasets in this repository are dedicated to the public domain under [CC0 1.0 Universal](./LICENSE).
