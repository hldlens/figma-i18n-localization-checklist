> **언어:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · **한국어** · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Figma 다국어 UI 텍스트 팽창률·RTL 미러링·개발 i18n 체크리스트

월 $200짜리 클라우드 현지화 SaaS 없이도 Figma 레이아웃과 실제 운영 i18n 코드를 빈틈없이 맞추세요. Auto-Fit 넘침 방지로 다국어 프레임을 복제하고, 아랍어/히브리어 RTL 미러링을 적용하며, i18next·iOS·Android·Flutter 문자열을 Git PR로 곧바로 동기화할 수 있습니다.

- **무료 온라인 검사기 (가입 불필요 · 12개 언어):** [UI 텍스트 확장 계산기](https://www.hldlens.com/ko/tools/ui-text-expansion-checker)
- **기계 판독용 데이터셋 (CSV / JSON):** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **단계별 가이드:** [다국어 및 Git PR](https://www.hldlens.com/ko/guides/figma-localization-git-pr)

---

## 1. 영어 원문 대비 UI 텍스트 길이 변화율 (12개 언어)

짧은 영어 UI 라벨(`Edit`, `Share`, `Billing`)은 긴 문단보다 독일어·프랑스어·스페인어 번역 시 훨씬 크게 늘어납니다. 버튼과 탭의 Auto Layout은 **짧은 UI (1–10자)** 기준으로 여유를 설계하세요.

| 로케일 | 언어 | 방향 | 짧은 UI (1–10자) | 중간 UI (11–20자) | 긴 문구 (>20자) |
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

### UI 컴포넌트별 넘침(Overflow) 위험 임계치

| UI 컴포넌트 | 주의 | 넘침 위험 |
| --- | --- | --- |
| **탭 / 세그먼트 컨트롤** | `+12%` (1.12×) | `+26%` (1.26×) |
| **버튼 / CTA** | `+15%` (1.15×) | `+32%` (1.32×) |
| **폼 라벨·보조 문구** | `+22%` (1.22×) | `+40%` (1.40×) |
| **제목 / 헤딩** | `+25%` (1.25×) | `+45%` (1.45×) |

---

## 2. 아랍어·히브리어 RTL 좌우 반전 규칙

| UI 요소 | RTL 반전 여부 | 기준 |
| --- | --- | --- |
| 가로 Auto Layout 행 (내비게이션·카드·폼) | **반전** | 주요 액션과 선행 아이콘이 오른쪽 끝으로 이동 |
| 좌측 정렬 본문·라벨 | **반전** | 우측 정렬로 전환 (가운데 정렬 제목은 유지) |
| 방향성 아이콘 (이전/다음 화살표·진행률 바) | **반전** | RTL에서는 앞으로 이동이 왼쪽을 가리킴 |
| 미디어 재생 컨트롤 (재생·일시정지·타임라인) | **유지** | 미디어 시간축은 전 세계 공통으로 좌→우 유지 |
| 브랜드 로고·시계·체크표시·전화번호·URL·코드 | **유지** | LTR 방향 유지 |

---

## 3. 개발 전달용 i18n 포맷 빠른 참조

| 플랫폼 | 표준 포맷 | 플레이스홀더 | 복수형 규격 |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` 또는 ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog 복수형 |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / 번역 도구** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | 원문/번역문 단위 |

---

## 4. Figma 다국어 현지화 및 Git PR 연동 워크플로우

1. **번역 전에 레이아웃 한계 먼저 스트레스 테스트** — Figma 안에서 무료 1프레임 의사 현지화, Longest Text 검사, EAA 125%–200% 확대 및 Alt Text 준수 검사를 실행해 여유가 부족한 버튼을 미리 찾아내세요.
2. **다국어 프레임 복제 및 Figma String Variables 동기화** — XLSX 또는 XLIFF 1.2/2.0을 가져와 Auto-Fit 글꼴 프리셋으로 현지화 프레임을 복제하고, RTL 미러링으로 아랍어/히브리어 화면을 반전하며, Virtual Locale Switcher로 미리 보거나 Figma String Variables를 양방향으로 업데이트하세요.
3. **QA 실행: 10가지 항목 감사, 12개 언어 맞춤법 및 용어집 검사** — 텍스트 넘침, 플레이스홀더, 변수에 바인딩되지 않은 하드코딩 문자열, 브랜드 용어 일관성을 점검하거나 Brand Voice 가드레일이 적용된 BYOK AI 문구 다듬기를 활용하세요.
4. **정리된 i18n 파일을 GitHub 또는 GitLab PR로 바로 푸시** — i18next JSON, Android XML, iOS .strings/.xcstrings, Flutter .arb를 내보내거나 가져오고, 내 컴퓨터에서 직접 양방향 GitHub/GitLab Pull/Merge Request를 생성하세요.

> 로컬 우선 및 제로 Figma OAuth: 스캔, 변경 비교(diff), 오프라인 OCR, 내보내기 모두 Figma Desktop 내부에서 로컬로 실행됩니다. 카피, 스프레드시트, 선택적 BYOK AI 키는 HLDLens 서버로 절대 업로드되지 않습니다.

---

## 5. 기능 및 요금 비교

CopyParcel 단일 시트로 이용할 수 있는 범위를 월 $29(연 $299) 플랜이나 동기화·리뷰·현지화 구독을 따로 합산하는 비용과 비교해 보세요.

| 주요 기능 | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Pro 월간 요금(시트당) | 월 $14.90 (적용 세금 포함) | 월 $29 (공식 게시 요금) |
| Pro 연간 요금(시트당) | 연 $142.80 (월 $11.90, 세금 포함 + 보너스 1개월 = 첫해 13개월) | 연 $299 (공식 게시 요금) |
| 영구 무료 도구 및 체험 | 무제한 찾기 및 바꾸기, Copy Workspace, 16종 //fake.* 생성기, 읽기 전용 감사 10종, 1프레임 의사 현지화(pseudo-l10n), 2프레임 리뷰 HTML + Pro 전체 기능 6회 체험 | 제한된 Pro 체험 |
| 양방향 데이터 동기화 | CSV, XLSX, 로컬 ZIP 이미지, Google Sheets, Notion, Airtable 및 JSON REST API(텍스트, Markdown, 이미지/SVG 채우기, 배리언트, 표시 여부) | CSV / XLSX / JSON / DOCX 텍스트 내보내기 및 재가져오기 |
| 오프라인 인터랙티브 시각 리뷰 HTML | 클라이언트와 PM이 Figma 시트 없이 화면 위에서 직접 카피를 수정하는 독립형 오프라인 HTML + 다중 리뷰어 JSON 병합 및 Copy Changelog | 스프레드시트 및 문서 기반 리뷰 워크플로 |
| 현지화, Auto-Fit 및 String Variables | XLSX/XLIFF 복제, Longest Text, Auto-Fit 넘침 방지, 양방향 String Variables, Virtual Locale Switcher, ASO 스크린샷 및 아랍어/히브리어 RTL | XLIFF / CSV 현지화 워크플로 |
| 개발 i18n 및 Git PR 연동 | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + GitHub/GitLab PR/MR 직접 동기화 | JSON / CSV / XLIFF 내보내기 |
| 오프라인 OCR, EAA 준수 및 제작 출력 | 8개 언어 오프라인 OCR, EAA 125%–200% 확대 및 Alt Text 검사, 12개 언어 맞춤법 검사, BYOK AI 문구 다듬기, CMYK 인쇄용 PDF, 표 및 9종 벡터 차트 | 맞춤법 검사 및 문서 내보내기 |
| 인증 방식 및 UI 언어 | Figma OAuth 불필요(키 직접 붙여넣기) · 12개 공식 UI 언어 | 영어 UI |

*경쟁 제품 요금은 작성 시점 기준 공개된 표준 요금을 반영하며 추후 변경될 수 있습니다. CopyParcel 내 기능 제공 범위는 요금제, Figma 에디터 환경 및 입력 파일에 따라 달라질 수 있습니다.*

---

## 6. 자주 묻는 질문 (FAQ)

### 어떤 개발용 현지화 파일 형식을 지원하나요?

CopyParcel은 i18next JSON, Android XML, iOS .strings 및 .xcstrings, Flutter .arb의 양방향 가져오기/내보내기를 지원하며, XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown, DOCX도 지원합니다.

### 현지화된 App Store / ASO 스크린샷도 깔끔하게 제작할 수 있나요?

네. CopyParcel의 Virtual Locale Switcher와 Auto-Fit 기반 다국어 복제로 현지화된 ASO 프레임을 생성한 뒤, FrameParcel과 연동해 언어별 폴더로 정리된 압축 PNG/WebP/AVIF 세트를 일괄 내보내기 할 수 있습니다.

### CopyParcel이 제 GitHub/GitLab 토큰이나 AI API 키를 저장하나요?

아니요. 토큰과 선택적 BYOK AI 키는 모두 로컬에만 저장되며, 사용자 기기에서 GitHub, GitLab 또는 선택한 AI 제공자와 직접 통신합니다.

---

## 7. 관련 무료 리소스

- [UI 텍스트 확장 계산기](https://www.hldlens.com/ko/tools/ui-text-expansion-checker)
- [오프라인 리뷰 HTML](https://www.hldlens.com/ko/guides/figma-offline-review-html)
- [Sheets·Notion 동기화](https://www.hldlens.com/ko/guides/figma-sheets-notion-sync)
- [CopyDoc 비교](https://www.hldlens.com/ko/compare/copydoc)
- [CopyParcel (한국어)](https://www.hldlens.com/ko/copyparcel) · [FrameParcel (한국어)](https://www.hldlens.com/ko/frameparcel)

## 라이선스

이 저장소의 참조 표와 데이터셋은 [CC0 1.0 Universal](./LICENSE) 퍼블릭 도메인으로 제공됩니다.
