> **言語:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · **日本語** · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma 多言語 UI テキスト膨張率・RTL ミラーリング・i18n チェックリスト

月額 $200 のクラウドローカライズ SaaS を使わずに、Figma レイアウトと本番 i18n コードを一致させましょう。Auto-Fit のはみ出し防止付きでローカライズ済みフレームを複製し、アラビア語/ヘブライ語 RTL を反転し、i18next、iOS、Android、Flutter を Git PR へ直接同期できます。

- **無料オンラインチェッカー（登録不要・12 言語対応）:** [UI テキスト膨張チェッカー](https://www.hldlens.com/ja/tools/ui-text-expansion-checker)
- **機械可読データセット（CSV / JSON）:** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **手順ガイド:** [多言語・Git PR 連携](https://www.hldlens.com/ja/guides/figma-localization-git-pr)

---

## 1. 英語基準の UI テキスト膨張率一覧（12 言語）

短い英語ラベル（`Edit` / `Share` / `Billing` など）は長文よりも翻訳時の伸長率が大きくなります。ボタンやタブの Auto Layout は **短い UI（1〜10 文字）** を基準に余白を確保してください。

| ロケール | 言語 | 書字方向 | 短い UI (1–10 文字) | 中程度 (11–20 文字) | 長文 (>20 文字) |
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

### UI コンポーネント別のはみ出しリスク基準

| UI コンポーネント | 注意基準 | はみ出し危険基準 |
| --- | --- | --- |
| **タブ / セグメント** | `+12%` (1.12×) | `+26%` (1.26×) |
| **ボタン / CTA** | `+15%` (1.15×) | `+32%` (1.32×) |
| **フォームラベル** | `+22%` (1.22×) | `+40%` (1.40×) |
| **見出し / タイトル** | `+25%` (1.25×) | `+45%` (1.45×) |

---

## 2. アラビア語・ヘブライ語 RTL ミラーリング早見表

| UI 要素 | RTL で反転？ | ガイドライン |
| --- | --- | --- |
| 横方向 Auto Layout（ナビ・カード・フォーム） | **反転する** | 主要アクションや先頭アイコンを右端へ移動 |
| 左揃えの本文・ラベル | **反転する** | 右揃えに変更（意図的な中央揃え見出しは維持） |
| 方向アイコン（戻る/進む矢印・シェブロン・進捗バー） | **反転する** | RTL では「進む」が左向きになります |
| メディア再生アイコン（再生・一時停止・シークバー） | **反転しない** | 動画・音声のタイムラインは世界共通で左→右 |
| ロゴ・時計・チェックマーク・電話番号・URL・コード | **反転しない** | LTR 方向と双方向分離を維持 |

---

## 3. 開発向け i18n フォーマット比較表

| プラットフォーム | 標準形式 | プレースホルダー | 複数形対応 |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` または ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog 複数形 |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / 翻訳会社** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | 翻訳ユニット単位 |

---

## 4. Figma での多言語展開・Git PR 連携フロー

1. **翻訳前にレイアウトの限界をストレステストする** — Figma 内で CopyParcel の無料 1 フレーム擬似ローカライズ、Longest Text チェック、EAA 125%–200% 拡大＆Alt Text 準拠チェックを実行し、余裕のないボタンを早期発見します。
2. **多言語フレームを複製し Figma String Variables を同期** — XLSX または XLIFF 1.2/2.0 を読み込んで Auto-Fit フォントプリセット付きでローカライズ済みフレームを複製し、RTL 反転でアラビア語/ヘブライ語画面を切り替え、Virtual Locale Switcher でプレビュー、または Figma String Variables を双方向更新します。
3. **QA を実行：10 項目監査、12 言語スペルチェック＆用語統一** — テキストのはみ出し、プレースホルダー、変数未バインドのハードコード文言、ブランド用語の一貫性を検証。Brand Voice ガードレール付きの BYOK AI リライトも利用できます。
4. **整った i18n ファイルを GitHub や GitLab の PR へ直接プッシュ** — i18next JSON、Android XML、iOS .strings/.xcstrings、Flutter .arb を書き出し・取得し、お使いのマシンから直接双方向の GitHub/GitLab プル/マージリクエストを作成できます。

> ローカル優先＆Figma OAuth 不要：スキャン、差分比較、オフライン OCR、書き出しはすべて Figma Desktop 内でローカル実行されます。コピー、スプレッドシート、任意の BYOK AI キーが HLDLens サーバーに送信されることはありません。

---

## 5. 機能・料金比較

1 シートあたりの CopyParcel と、月額 $29（年額 $299）や同期・レビュー・ローカライズツールの個別契約との違いを比較できます。

| 機能・項目 | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Pro 月額料金（1 シートあたり） | $14.90 / 月（適用税込み） | $29 / 月（公開標準価格） |
| Pro 年額料金（1 シートあたり） | $142.80 / 年（$11.90/月、税込＋1 か月分ボーナス＝初年度 13 か月） | $299 / 年（公開標準価格） |
| 永久無料ツール＆試用回数 | 無制限の検索・置換、Copy Workspace、16 種の //fake.* ジェネレーター、10 項目の読み取り専用監査、1 フレーム擬似ローカライズ、2 フレームレビュー HTML ＋ Pro 全機能 6 回試用 | Pro 試用に制限あり |
| 双方向データ同期 | CSV、XLSX、ローカル ZIP 画像、Google Sheets、Notion、Airtable、JSON REST API（テキスト、Markdown、画像/SVG 塗り、バリアント、表示切り替え） | CSV / XLSX / JSON / DOCX のテキスト書き出し・再取り込み |
| オフライン対話型ビジュアルレビュー HTML | Figma シート不要でクライアント/PM が画面上で直接文言を編集できる単体オフライン HTML ＋ 複数レビュアー JSON マージ＆Copy Changelog | スプレッドシートおよびドキュメントベースのレビュー |
| ローカライズ、Auto-Fit＆String Variables | XLSX/XLIFF 複製、Longest Text、Auto-Fit はみ出し防止、双方向 String Variables、Virtual Locale Switcher、ASO スクリーンショット、アラビア語/ヘブライ語 RTL | XLIFF / CSV ローカライズワークフロー |
| エンジニア向け i18n＆Git PR | i18next、Android XML、iOS .strings/.xcstrings、Flutter .arb ＋ GitHub/GitLab PR/MR 直接同期 | JSON / CSV / XLIFF 書き出し |
| オフライン OCR、EAA 準拠＆制作支援 | 8 言語オフライン OCR、EAA 125%–200% 拡大・Alt Text チェック、12 言語スペルチェック、BYOK AI リライト、CMYK 印刷 PDF、表＆ベクターグラフ 9 種 | スペルチェック＆ドキュメント書き出し |
| ライセンス認証＆UI 言語 | Figma OAuth 不要（キー直接貼り付け）· 公式 UI 12 言語対応 | 英語 UI |

*競合製品の価格は執筆時点で公開されている標準料金に基づくもので、変更される場合があります。CopyParcel で利用できる機能はプラン、エディター環境、入力データによって異なります。*

---

## 6. よくある質問（FAQ）

### どの開発向けローカライズファイル形式に対応していますか？

CopyParcel は i18next JSON、Android XML、iOS .strings および .xcstrings、Flutter .arb、さらに XLIFF 1.2/2.0、CSV、XLSX、JSON、Markdown、DOCX の双方向インポート/エクスポートに対応しています。

### ローカライズされた App Store / ASO スクリーンショットもきれいに作成できますか？

はい。Virtual Locale Switcher と Auto-Fit 付き多言語複製でローカライズ済み ASO フレームを生成し、FrameParcel と組み合わせれば言語別フォルダに整理された圧縮済み PNG/WebP/AVIF セットを一括書き出しできます。

### CopyParcel は GitHub/GitLab トークンや AI API キーを保存しますか？

いいえ。トークンや任意の BYOK AI キーはローカルに保持され、お使いの端末から GitHub、GitLab、または選択した AI プロバイダーと直接通信します。

---

## 7. 関連する無料ツールとガイド

- [UI テキスト膨張チェッカー](https://www.hldlens.com/ja/tools/ui-text-expansion-checker)
- [オフライン校正 HTML](https://www.hldlens.com/ja/guides/figma-offline-review-html)
- [Sheets・Notion 同期](https://www.hldlens.com/ja/guides/figma-sheets-notion-sync)
- [CopyDoc 比較](https://www.hldlens.com/ja/compare/copydoc)
- [CopyParcel (日本語)](https://www.hldlens.com/ja/copyparcel) · [FrameParcel (日本語)](https://www.hldlens.com/ja/frameparcel)

## ライセンス

本リポジトリのチェックリストとデータセットは [CC0 1.0 Universal](./LICENSE)（パブリックドメイン）で公開しています。
