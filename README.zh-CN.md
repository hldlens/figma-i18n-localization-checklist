> **语言:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · **简体中文** · [繁體中文](./README.zh-TW.md)

# Figma 多语言 UI 文本膨胀率、RTL 镜像与研发 i18n 交付速查清单

不用花每月 $200 订阅云端文案 SaaS，就能在 Figma 本地搞定从多语言翻译预览到研发代码合入的全过程：克隆多语种画板、Auto-Fit 防撑爆按钮、阿拉伯/希伯来语 RTL 镜像，并直连 GitHub/GitLab 提交 i18n PR。

- **免费在线检测工具（免注册 · 支持 12 种语言）:** [多语言文案膨胀预测器](https://www.hldlens.com/zh-cn/tools/ui-text-expansion-checker)
- **可直接读取的参考数据集（CSV / JSON）:** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **图文实操指南:** [多语言与 Git PR](https://www.hldlens.com/zh-cn/guides/figma-localization-git-pr)

---

## 1. 12 种主流语言的 UI 文本膨胀倍率表（以英文为基准）

越短的英文按钮词（如 `Edit`、`Share`、`Billing`），翻成德语、法语、波兰语时的膨胀比例越夸张。设计按钮、标签页与徽章的 Auto Layout 时，请按 **短文案（1–10 字符）** 列预留空间。

| 语言代码 | 语言 | 排版方向 | 短文案 (1–10 字符) | 中等文案 (11–20 字符) | 长文案 (>20 字符) |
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

### 常见 UI 组件爆框风险阈值

| UI 组件 | 留意留白 | 高爆框风险 |
| --- | --- | --- |
| **标签页 / 分段控件（Tabs）** | `+12%` (1.12×) | `+26%` (1.26×) |
| **按钮 / 行动号召（Buttons）** | `+15%` (1.15×) | `+32%` (1.32×) |
| **表单标签与提示语** | `+22%` (1.22×) | `+40%` (1.40×) |
| **页面标题与大字标题** | `+25%` (1.25×) | `+45%` (1.45×) |

---

## 2. 阿拉伯语 / 希伯来语 RTL 镜像规则速查（哪些要翻转、哪些不能翻）

| 界面元素 | RTL 是否镜像？ | 规范说明 |
| --- | --- | --- |
| 横向 Auto Layout 排列（导航栏、表单行、卡片） | **需要翻转** | 主操作、头像与前置图标移至右侧边缘 |
| 左对齐正文与标签 | **需要翻转** | 切换为右对齐；原本居中的标题保持居中 |
| 方向类图标（前进/返回箭头、折叠箭头、进度条） | **需要翻转** | RTL 下“前进”指向左侧 |
| 媒体播放控件（播放、暂停、快进、视频进度条） | **不要翻转** | 音视频时间轴全球统一从左到右 |
| 品牌 Logo、时钟、对勾、电话号码、网址、代码 | **不要翻转** | 保持从左到右（LTR）顺序与双向文本隔离 |

---

## 3. 研发端 i18n 国际化文件格式速查

| 目标平台 | 标准文件格式 | 常见占位符 | 复数规则标准 |
| --- | --- | --- | --- |
| **Web（React / Vue / Next.js）** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` 或 ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog 复数 |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **翻译平台 / 外包（TMS）** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | 源文/译文翻译单元 |

---

## 4. Figma 多语言防爆框与 Git PR 同步步骤

1. **翻译前先做版面抗压体检** — 使用 CopyParcel 永久免费的单画板伪本地化、10 项只读文案体检，以及最长文案测试和 EAA 125%–200% 缩放检查，提前发现容易爆框的紧凑按钮。
2. **批量克隆多语言画板并同步 Figma String Variables** — 导入 XLSX 或 XLIFF 1.2/2.0，启用 Auto-Fit 字号预设批量生成多语种画板，对阿拉伯/希伯来语一键 RTL 镜像，或用虚拟语言切换器快速核对 ASO 商店截图。
3. **执行多语言质检：拼写、术语表与品牌语气** — 运行 12 语种拼写检查与团队术语表核对，也可使用自带密钥（BYOK）的 AI 改写并自动遵守品牌语气规范。
4. **导出研发格式并直接向 GitHub / GitLab 提 PR** — 支持 i18next JSON、Android XML、iOS .strings/.xcstrings 与 Flutter .arb 双向读写，从本机直连 GitHub/GitLab 发起或同步 PR/MR。

> 本地优先 · 免 Figma OAuth：扫描、差异对比、离线 OCR 与导出均在 Figma Desktop 本地执行。您的设计文案、表格数据与自带 AI 密钥绝不上传至 HLDLens 服务器。

---

## 5. 核心功能与价格对比

对比单个席位的完整能力覆盖，告别同时为表格同步、评审、多语言和 OCR 叠买多款插件。

| 对比维度 | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Pro 月付价格（每席位） | $14.90 / 月（已含适用税费） | $29 / 月（公开标价） |
| Pro 年付价格（每席位） | $142.80 / 年（折合 $11.90/月，含税 + 首年加赠 1 个月 = 13 个月） | $299 / 年（公开标价） |
| 永久免费工具与试用 | 查找替换、Copy Workspace、16 种 //fake.* 假数据、10 项只读体检、单画板伪本地化、2 画板离线交互评审 HTML 永久免费 + 6 次完整 Pro 试用 | 有限次数 Pro 试用 |
| 多数据源双向同步 | CSV、XLSX、本地 ZIP 图片、Google Sheets、Notion、Airtable 与 JSON API（含 Markdown、图片/SVG 填充、组件变体与显隐） | CSV / XLSX / JSON / DOCX 文本导出与回导 |
| 离线交互式视觉评审 HTML | 导出单个本地 HTML，客户/PM 无需买 Figma 席位即可直接在画面上改字，支持多人 JSON 反馈合并与变更日志 | 以表格或文档形式往返审阅 |
| 多语言本地化、Auto-Fit 与变量 | XLSX/XLIFF 克隆、最长文案检测、Auto-Fit 防爆框、双向 Figma String Variables、虚拟语言切换、ASO 截图与阿拉伯/希伯来语 RTL 镜像 | XLIFF / CSV 多语言导入导出 |
| 研发 i18n 与 Git PR 同步 | 支持 i18next、Android XML、iOS .strings/.xcstrings、Flutter .arb，直连 GitHub / GitLab 双向 PR/MR | JSON / CSV / XLIFF 文件导出 |
| 离线 OCR、EAA 合规与文档工具 | 离线 8 语种截图 OCR、EAA 125%–200% 缩放与 Alt Text 检查、12 语种拼写检查、自带密钥 AI 改写、CMYK 印刷 PDF、自动表格与 9 种矢量图表 | 拼写检查与基础文档导出 |
| 激活方式与界面语言 | 免浏览器 Figma OAuth（粘贴密钥即用）· 官方 12 种语言 | 仅英文界面 |

*竞品价格参考撰写时的公开标准标价，具体以对方官网为准。CopyParcel 各项能力取决于您的方案、宿主编辑器及输入内容。*

---

## 6. 常见问题（FAQ）

### 支持哪些研发端国际化文件格式？

支持双向导入导出 i18next JSON、Android XML、iOS .strings / .xcstrings、Flutter .arb，以及 XLIFF 1.2/2.0、CSV、XLSX、JSON、Markdown 与 DOCX。

### 适合用来批量制作多语言 App Store / Google Play ASO 截图吗？

非常适合。先用 CopyParcel 克隆 12 语种画板并自动 Auto-Fit 防溢出，再用姐妹插件 FrameParcel 跨页按语言自动建文件夹批量压缩导出。

### GitHub/GitLab 令牌或自带 AI 密钥会传到 HLDLens 服务器吗？

不会。令牌与密钥仅留在本地，由您的设备直连 GitHub、GitLab 或您指定的 AI 服务商。

---

## 7. 相关免费工具与指南

- [多语言文案膨胀预测器](https://www.hldlens.com/zh-cn/tools/ui-text-expansion-checker)
- [离线视觉评审 HTML](https://www.hldlens.com/zh-cn/guides/figma-offline-review-html)
- [表格与 Notion 同步](https://www.hldlens.com/zh-cn/guides/figma-sheets-notion-sync)
- [对比 CopyDoc](https://www.hldlens.com/zh-cn/compare/copydoc)
- [CopyParcel (简体中文)](https://www.hldlens.com/zh-cn/copyparcel) · [FrameParcel (简体中文)](https://www.hldlens.com/zh-cn/frameparcel)

## 开源协议

本仓库的速查表与数据集采用 [CC0 1.0 Universal](./LICENSE)（公有领域）发布，可自由用于设计规范、多语言脚本或团队文档。
