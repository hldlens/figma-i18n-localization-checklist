# Figma Multi-Locale UI Text Expansion, RTL & Engineering i18n Checklist

A practical localization and copy-handoff reference for product designers, UX writers, and frontend/mobile engineers shipping multi-language UIs from **Figma**.

- **Interactive Tool (free, no signup, 12 languages):** [UI Text Expansion & RTL Risk Checker](https://www.hldlens.com/tools/ui-text-expansion-checker)
- **Machine-Readable Datasets:** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Step-by-Step Guide:** [Figma Multi-Locale Localization, Auto-Fit, RTL & GitHub/GitLab PR Sync](https://www.hldlens.com/guides/figma-localization-git-pr)

---

## 1. UI Text Expansion Multipliers vs English Source

Short English labels (`"Edit"`, `"Share"`, `"Billing"`) expand far more sharply than long paragraphs. Budget Auto Layout containers for the **Short UI (1–10 chars)** column on buttons, badges, and navigation tabs.

| Locale | Language | Direction | Short UI (1–10 chars) | Medium UI (11–20 chars) | Longer Copy (>20 chars) | Layout Notes |
| --- | --- | :---: | :---: | :---: | :---: | --- |
| `de` | **Deutsch (German)** | LTR | **+60%** | +48% | +35% | Long compound nouns; highest overflow risk on short buttons and tabs |
| `pl` | **Polski (Polish)** | LTR | **+48%** | +38% | +28% | Inflected endings and diacritics expand labels and table headers |
| `fr` | **Français (French)** | LTR | **+45%** | +35% | +25% | Verbose prepositions and spaces before punctuation (: ? !) |
| `es` | **Español (Spanish)** | LTR | **+43%** | +34% | +25% | Consistent horizontal growth across CTAs, helper copy, and modals |
| `pt-BR` | **Português (Brazil)** | LTR | **+38%** | +30% | +22% | Moderate expansion; watch short pill badges and mobile nav items |
| `nl` | **Nederlands (Dutch)** | LTR | **+32%** | +25% | +18% | Compound words can prevent soft line wraps in narrow columns |
| `ar` | **العربية (Arabic)** | RTL | **+33%** | +25% | +18% | Full RTL mirroring required; slightly taller line-height recommended |
| `he` | **עברית (Hebrew)** | RTL | **+15%** | +10% | +5% | Compact width, but full RTL layout mirroring and bidi handling required |
| `ja` | **日本語 (Japanese)** | LTR | **-7%** | -11% | -15% | Fewer characters but wider glyphs; line-height 1.5–1.7× recommended |
| `ko` | **한국어 (Korean)** | LTR | **-12%** | -15% | -18% | Compact width; avoid mid-word syllable breaks where possible |
| `zh-CN` | **简体中文 (Simplified Chinese)** | LTR | **-38%** | -40% | -42% | Shortest character count; never size shared containers from Chinese alone |
| `zh-TW` | **繁體中文 (Traditional Chinese)** | LTR | **-36%** | -38% | -40% | Compact character count; higher stroke density benefits from >=12 px body size |

### Component Overflow Risk Thresholds

| UI Component | Watch Threshold | Overflow Risk Threshold | Design Recommendation |
| --- | :---: | :---: | --- |
| **Tabs / Segmented Controls** | `+12%` (1.12×) | `+26%` (1.26×) | Use `Hug contents` or scrollable tab bars; avoid fixed equal-width tabs |
| **Buttons / CTAs** | `+15%` (1.15×) | `+32%` (1.32×) | Allow horizontal growth with min-width + wrapping or Auto-Fit floor |
| **Form Labels & Helper Text** | `+22%` (1.22×) | `+40%` (1.40×) | Stack labels above inputs instead of fixed-width side-by-side columns |
| **Headings & Hero Titles** | `+25%` (1.25×) | `+45%` (1.45×) | Allow 2–3 lines with generous vertical Auto Layout gap |

> Tip: Paste any English button, tab, or heading label into the free [UI Text Expansion & RTL Risk Checker](https://www.hldlens.com/tools/ui-text-expansion-checker) to preview German/French/Arabic expansion before locking Auto Layout widths.

---

## 2. Figma Auto Layout & Pre-Translation QA Checklist

- [ ] **No fixed-height text boxes** on wrapping copy—use Auto Height + Auto Layout `Fill container` horizontally so translated lines push sibling elements cleanly instead of overlapping.
- [ ] **Never concatenate separate text layers into one sentence** (e.g., `"Delete "` + `"3"` + `" items"`). Word order changes across Japanese, German, and Arabic—always keep one text node with placeholders like `"Delete {count} items"`.
- [ ] **Run pseudo-localization before sending strings to translators** (accented characters + ~35% bracketed padding like `[Šàvé çhàñgés ———]`) to expose truncation, hardcoded strings, and clipping early.
- [ ] **Protect placeholders & ICU syntax** (`{{name}}`, `%1$s`, `%@`, `{count, plural, one {# item} other {# items}}`) so translators or AI rewrites never translate variable tokens.
- [ ] **Check EAA / WCAG 125%–200% text zoom** and missing Alt Text on key conversion and onboarding flows.

---

## 3. Arabic & Hebrew RTL Mirroring Rules (What Flips vs What Stays)

| Element Type | Mirror in RTL? | Notes |
| --- | :---: | --- |
| **Horizontal Auto Layout order** (nav bars, form rows, cards) | **Yes** | Primary actions, avatars, and leading icons move to the right edge |
| **Text alignment** (left-aligned body/labels) | **Yes** | Flip to right-aligned; keep intentionally centered headings centered |
| **Directional icons** (back/forward arrows, chevrons, undo/redo, progress bars) | **Yes** | Forward means pointing **left** in RTL |
| **Media playback controls** (play, pause, fast-forward, rewind, video scrubber) | **No** | Media timelines follow universal left-to-right convention |
| **Brand logos, clocks, checkmarks, phone numbers, URLs, code** | **No** | Keep LTR direction (`dir="ltr"` / Unicode bidi isolation for phone numbers and emails) |

---

## 4. Engineering i18n Format Quick Reference

| Target Platform | Standard File Format | Placeholder Example | Pluralization Standard |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` (`locales/de/common.json`) | `{{count}}`, `{{userName}}` | i18next `_one` / `_other` or ICU MessageFormat |
| **Android** | `res/values-de/strings.xml` | `%1$s`, `%2$d` | `<plurals>` (`zero`, `one`, `two`, `few`, `many`, `other`) |
| **iOS / macOS (Xcode 15+)** | `Localizable.xcstrings` (String Catalog) & `.strings` | `%@`, `%lld` | String Catalog plural variations |
| **Flutter / Dart** | `app_de.arb` (Application Resource Bundle) | `{count}` | ICU MessageFormat inside ARB |
| **TMS / Translation Agencies** | `XLIFF 1.2` & `XLIFF 2.0` (`.xlf`) | `<ph>` / `<x/>` tags | Preserved source/target units with notes |

---

## 5. Figma Copy Review, Data Sync & Engineering i18n Comparison

| Workflow | Manual / Native Figma | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- | --- |
| Stakeholder copy review without Figma seats | Requires Figma access or screenshots | **Standalone offline interactive visual review HTML** + multi-reviewer JSON merge (≤2 frames free forever) | Spreadsheet / doc exports |
| Bidirectional data sync | Manual | CSV, XLSX, ZIP images, Google Sheets, Notion, Airtable & JSON APIs | CSV / XLSX / JSON / DOCX |
| Multi-locale layout & String Variables | Manual | XLSX/XLIFF cloning, Auto-Fit overflow prevention, two-way Variables, Virtual Locale Switcher & Arabic/Hebrew RTL | XLIFF / CSV workflows |
| Engineering i18n & Git PRs | Manual | i18next, Android XML, iOS `.strings`/`.xcstrings`, Flutter `.arb` + direct GitHub/GitLab PR sync | JSON / CSV / XLIFF |
| Offline OCR & accessibility checks | No | Offline 8-language OCR + EAA 125%–200% zoom & Alt Text checks | Spell check & doc exports |
| Activation & UI languages | Figma login | **Direct license-key paste (no browser Figma OAuth)** · 12 UI languages | English UI |
| Pro annual price (per seat) | Included | **$142.80/yr ($11.90/mo, taxes included, 13 months in year 1)** | $299/yr public rate |

*Pricing reflects publicly listed standard rates at the time of writing and may change. Native Figma Variables work well for small single-file projects within Figma's plan mode limits.*

---

## 6. Related Free Resources

- [Free UI Text Expansion & RTL Risk Checker](https://www.hldlens.com/tools/ui-text-expansion-checker)
- [Offline Interactive Visual Copy Review HTML for Figma](https://www.hldlens.com/guides/figma-offline-review-html)
- [Sync Google Sheets, Notion, Airtable & CSV into Figma](https://www.hldlens.com/guides/figma-sheets-notion-sync)
- [CopyParcel vs CopyDoc Text Kit](https://www.hldlens.com/compare/copydoc)
- [CopyParcel Product Overview](https://www.hldlens.com/copyparcel) · [Sister Export Plugin: FrameParcel](https://www.hldlens.com/frameparcel)

## License

The reference tables and datasets in this repository are dedicated to the public domain under [CC0 1.0 Universal](./LICENSE). Feel free to reuse them in design systems, localization scripts, or team playbooks.
