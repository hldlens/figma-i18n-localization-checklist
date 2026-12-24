> **語言:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · **繁體中文**

# Figma 多語系 UI 文字膨脹率、RTL 鏡像與研發 i18n 交付速查清單

不須每月花 $200 訂閱雲端文案 SaaS，也能在 Figma 本機完成多語系複製、Auto-Fit 防溢位、阿拉伯/希伯來語 RTL 鏡像，並直接同步 i18next、iOS、Android 或 Flutter 至 GitHub/GitLab PR。

- **免費線上檢測工具（免註冊 · 支援 12 種語言）:** [多語系文案膨脹預測器](https://www.hldlens.com/zh-tw/tools/ui-text-expansion-checker)
- **可直接讀取的參考資料集（CSV / JSON）:** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **步驟教學指南:** [多語系與 Git PR](https://www.hldlens.com/zh-tw/guides/figma-localization-git-pr)

---

## 1. 12 種主流語言的 UI 文字膨脹倍率表（以英文為基準）

越短的英文按鈕文字（如 `Edit`、`Share`、`Billing`），翻譯成德語、法語、波蘭語時的膨脹幅度越顯著。規劃按鈕、分頁與標籤的 Auto Layout 時，建議以 **短文案（1–10 字元）** 欄位預留空間。

| 語系代碼 | 語言 | 排版方向 | 短文案 (1–10 字元) | 中等文案 (11–20 字元) | 長文案 (>20 字元) |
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

### 常見 UI 元件爆框風險門檻

| UI 元件 | 留意留白 | 高爆框風險 |
| --- | --- | --- |
| **分頁 / 分段控制項（Tabs）** | `+12%` (1.12×) | `+26%` (1.26×) |
| **按鈕 / 行動呼籲（Buttons）** | `+15%` (1.15×) | `+32%` (1.32×) |
| **表單標籤與輔助說明** | `+22%` (1.22×) | `+40%` (1.40×) |
| **頁面主標與大標題** | `+25%` (1.25×) | `+45%` (1.45×) |

---

## 2. 阿拉伯語 / 希伯來語 RTL 鏡像規則速查（哪些需翻轉、哪些不可翻）

| 介面元素 | RTL 是否鏡像？ | 規範說明 |
| --- | --- | --- |
| 橫向 Auto Layout 排列（導覽列、表單列、卡片） | **需要翻轉** | 主操作、頭像與前置圖示移至右側邊緣 |
| 靠左對齊內文與標籤 | **需要翻轉** | 改為靠右對齊；原本置中的標題維持置中 |
| 方向性圖示（前進/返回箭頭、展開箭頭、進度條） | **需要翻轉** | RTL 下「前進」指向左側 |
| 媒體播放控制項（播放、暫停、快轉、時間軸） | **不要翻轉** | 影音時間軸全球統一維持由左至右 |
| 品牌 Logo、時鐘、勾選符號、電話號碼、網址、程式碼 | **不要翻轉** | 保持由左至右（LTR）順序與雙向文字隔離 |

---

## 3. 工程端 i18n 國際化檔案格式速查

| 目標平台 | 標準檔案格式 | 常見佔位符 | 複數規則標準 |
| --- | --- | --- | --- |
| **Web（React / Vue / Next.js）** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` 或 ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog 複數 |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **翻譯平台 / 委外（TMS）** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | 原文/譯文翻譯單元 |

---

## 4. Figma 多語系防爆框與 Git PR 同步步驟

1. **翻譯前先做版面抗壓體檢** — 使用 CopyParcel 永久免費的單畫板偽在地化、10 項唯讀文案體檢，以及最長文案測試與 EAA 125%–200% 縮放檢查，提早找出過窄按鈕。
2. **批次複製多語系畫板並同步 String Variables** — 匯入 XLSX 或 XLIFF 1.2/2.0，啟用 Auto-Fit 批次建立多語系畫板、對阿拉伯/希伯來語一鍵 RTL 鏡像，或以虛擬語系切換器預覽 ASO 截圖。
3. **執行多語系品管：拼字、術語表與品牌語氣** — 執行 12 語種拼字檢查與團隊術語表核對，亦可用自帶金鑰（BYOK）的 AI 改寫並遵守品牌語氣規範。
4. **匯出研發格式並直連 GitHub / GitLab 發起 PR** — 支援 i18next JSON、Android XML、iOS .strings/.xcstrings 與 Flutter .arb 雙向讀寫，由本機直連 GitHub/GitLab 同步 PR/MR。

> 本機優先 · 免 Figma OAuth：掃描、差異比對、離線 OCR 與匯出皆於 Figma Desktop 本機執行。您的設計文案、試算表與自帶 AI 金鑰絕不上傳至 HLDLens 伺服器。

---

## 5. 功能與價格比較

比較單一席位的完整能力覆蓋，不必同時為資料同步、評審、多語系與 OCR 分別訂閱多款外掛。

| 比較項目 | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Pro 月付價格（每席位） | $14.90 / 月（已含適用稅費） | $29 / 月（公開標價） |
| Pro 年付價格（每席位） | $142.80 / 年（折合 $11.90/月，含稅 + 首年加贈 1 個月 = 13 個月） | $299 / 年（公開標價） |
| 永久免費工具與試用 | 尋找取代、Copy Workspace、16 種 //fake.* 假資料、10 項唯讀體檢、單畫板偽在地化、2 畫板離線互動評審 HTML 永久免費 + 6 次完整 Pro 試用 | 有限次數 Pro 試用 |
| 多資料來源雙向同步 | CSV、XLSX、本機 ZIP 圖檔、Google Sheets、Notion、Airtable 與 JSON API（含 Markdown、圖片/SVG 填色、元件變體與顯隱） | CSV / XLSX / JSON / DOCX 文字匯出與回匯 |
| 離線互動視覺評審 HTML | 匯出單一本機 HTML，客戶/PM 無須購買 Figma 席位即可直接在畫面上改字，支援多人 JSON 合併與變更紀錄 | 以試算表或文件形式往返審閱 |
| 多語系在地化、Auto-Fit 與變數 | XLSX/XLIFF 複製、最長文案檢測、Auto-Fit 防溢位、雙向 Figma String Variables、虛擬語系切換、ASO 截圖與阿拉伯/希伯來語 RTL 鏡像 | XLIFF / CSV 多語系匯入匯出 |
| 研發 i18n 與 Git PR 同步 | 支援 i18next、Android XML、iOS .strings/.xcstrings、Flutter .arb，直連 GitHub / GitLab 雙向 PR/MR | JSON / CSV / XLIFF 檔案匯出 |
| 離線 OCR、EAA 合規與文件工具 | 離線 8 語種截圖 OCR、EAA 125%–200% 縮放與 Alt Text 檢查、12 語種拼字檢查、自帶金鑰 AI 改寫、CMYK 印刷 PDF、自動表格與 9 種向量圖表 | 拼字檢查與基礎文件匯出 |
| 啟用方式與介面語言 | 免瀏覽器 Figma OAuth（貼上金鑰即用）· 官方 12 種語言 | 僅英文介面 |

*競品價格係參考撰寫時的公開標準標價，實際請以對方官網為準。CopyParcel 各項功能視您的方案、編輯器與來源內容而定。*

---

## 6. 常見問題（FAQ）

### 支援哪些研發端國際化檔案格式？

支援雙向匯入匯出 i18next JSON、Android XML、iOS .strings / .xcstrings、Flutter .arb，以及 XLIFF 1.2/2.0、CSV、XLSX、JSON、Markdown 與 DOCX。

### 適合用來批次製作多語系 App Store / Google Play ASO 截圖嗎？

非常適合。先用 CopyParcel 複製多語系畫板並自動 Auto-Fit 防溢位，再搭配姐妹外掛 FrameParcel 跨頁依語系建立資料夾批次壓縮匯出。

### GitHub/GitLab 權杖或自帶 AI 金鑰會傳到 HLDLens 伺服器嗎？

不會。權杖與金鑰均保留於本機，由您的裝置直連 GitHub、GitLab 或您選擇的 AI 服務商。

---

## 7. 相關免費工具與指南

- [多語系文案膨脹預測器](https://www.hldlens.com/zh-tw/tools/ui-text-expansion-checker)
- [離線視覺評審 HTML](https://www.hldlens.com/zh-tw/guides/figma-offline-review-html)
- [試算表與 Notion 同步](https://www.hldlens.com/zh-tw/guides/figma-sheets-notion-sync)
- [對比 CopyDoc](https://www.hldlens.com/zh-tw/compare/copydoc)
- [CopyParcel (繁體中文)](https://www.hldlens.com/zh-tw/copyparcel) · [FrameParcel (繁體中文)](https://www.hldlens.com/zh-tw/frameparcel)

## 授權條款

本儲存庫的速查表與資料集以 [CC0 1.0 Universal](./LICENSE)（公眾領域）釋出，歡迎自由用於設計系統、多語系腳本或團隊文件。
