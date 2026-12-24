> **Języki:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · [Português (BR)](./README.pt-BR.md) · **Polski** · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Checklista Figma: rozszerzanie tekstu UI, RTL i formaty i18n dla zespołów

Utrzymuj makiety w Figmie i produkcyjny kod i18n w pełnej zgodności bez chmurowego SaaS do lokalizacji za $200/miesiąc. Klonuj zlokalizowane ramki z ochroną przed przepełnieniem Auto-Fit, odbijaj układy RTL dla arabskiego/hebrajskiego i synchronizuj i18next, iOS, Android lub Flutter prosto do PR-ów w Gicie.

- **Darmowy kalkulator online (bez rejestracji, 12 języków):** [Kalkulator tekstu UI](https://www.hldlens.com/pl/tools/ui-text-expansion-checker)
- **Zbiory danych (CSV / JSON):** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Poradnik krok po kroku:** [Lokalizacja i Git PR](https://www.hldlens.com/pl/guides/figma-localization-git-pr)

---

## 1. Współczynniki rozszerzania tekstu UI względem angielskiego (12 języków)

Krótkie etykiety angielskie wydłużają się po tłumaczeniu znacznie mocniej niż długie akapity. Przyciski i zakładki w Auto Layout projektuj pod kolumnę **Krótki (1–10 zn.)**.

| Locale | Język | Kierunek | Krótki (1–10 zn.) | Średni (11–20 zn.) | Długi (>20 zn.) |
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

### Progi ryzyka przepełnienia komponentów UI

| Komponent UI | Uwaga | Ryzyko przepełnienia |
| --- | --- | --- |
| **Zakładki / Segmented Controls** | `+12%` (1,12×) | `+26%` (1,26×) |
| **Przyciski / CTA** | `+15%` (1,15×) | `+32%` (1,32×) |
| **Etykiety formularzy** | `+22%` (1,22×) | `+40%` (1,40×) |
| **Nagłówki** | `+25%` (1,25×) | `+45%` (1,45×) |

---

## 2. Zasady lustrzanego odbicia RTL (arabski i hebrajski)

| Element UI | Odbijać w RTL? | Zasada |
| --- | --- | --- |
| Poziomy Auto Layout (nawigacja, karty, formularze) | **Tak** | Główne akcje i ikony przechodzą na prawą krawędź |
| Tekst wyrównany do lewej | **Tak** | Wyrównaj do prawej; wyśrodkowane nagłówki zostają na środku |
| Ikony kierunkowe (strzałki, szewrony, paski postępu) | **Tak** | Kierunek naprzód wskazuje w lewo w RTL |
| Sterowanie multimediami (play, pauza, oś czasu) | **Nie** | Oś czasu multimediów zawsze biegnie od lewej do prawej |
| Logotypy, zegary, znaczniki wyboru, numery telefonów, URL, kod | **Nie** | Zachowaj kierunek LTR |

---

## 3. Przegląd formatów i18n dla programistów

| Platforma | Standardowy format | Zmienne | Liczba mnoga |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` lub ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / Tłumacze** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | Jednostki źródło/cel |

---

## 4. Proces lokalizacji i Git PR w Figmie

1. **Przetestuj wytrzymałość układu przed tłumaczeniem** — Uruchom darmową pseudo-lokalizację 1 ramki w CopyParcel, kontrolę Longest Text oraz testy zgodności EAA dla powiększenia 125%–200% i Alt Text wprost w Figmie, aby wcześnie wychwycić zbyt ciasne przyciski.
2. **Klonuj ramki wielojęzyczne i synchronizuj Figma String Variables** — Zaimportuj XLSX lub XLIFF 1.2/2.0, aby klonować zlokalizowane ramki z presetami fontów Auto-Fit, odbijać ekrany arabskie/hebrajskie w RTL, przeglądać je przez Virtual Locale Switcher lub aktualizować Figma String Variables dwukierunkowo.
3. **Wykonaj QA: 10-punktowy audyt, korektę w 12 językach i terminologię** — Sprawdź przepełnienie tekstu, placeholdery, niepowiązane teksty zakodowane na stałe i spójność terminologii marki — albo użyj przepisywania AI z własnym kluczem (BYOK) z regułami Brand Voice.
4. **Wypchnij czyste pliki i18n prosto do PR-ów na GitHubie lub GitLabie** — Eksportuj lub pobieraj i18next JSON, Android XML, iOS .strings/.xcstrings i Flutter .arb oraz otwieraj dwukierunkowe pull/merge requesty GitHub/GitLab bezpośrednio ze swojego komputera.

> Local-first i zero Figma OAuth: skanowanie, diffy, OCR offline oraz eksporty działają lokalnie w Figma Desktop. Twoje teksty, arkusze i opcjonalne klucze AI BYOK nigdy nie są wysyłane na serwery HLDLens.

---

## 5. Porównanie funkcji i cen

Porównaj, co obejmuje jedno stanowisko CopyParcel względem kosztu $29/miesiąc ($299/rok) lub opłacania osobnych subskrypcji do synchronizacji, recenzji i lokalizacji.

| Możliwość | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Cena Pro miesięczna (za stanowisko) | $14.90 / mies. (z należnymi podatkami) | $29 / mies. (standardowa cena katalogowa) |
| Cena Pro roczna (za stanowisko) | $142.80 / rok ($11.90/mies., z podatkami + 1 miesiąc gratis = 13 mies. w 1. roku) | $299 / rok (standardowa cena katalogowa) |
| Narzędzia darmowe na zawsze i próba | Nielimitowane Znajdź i zamień, Copy Workspace, 16 generatorów //fake.*, 10 audytów tylko do odczytu, pseudo-l10n na 1 ramce, review HTML na 2 ramkach + 6 pełnych uruchomień próbnych Pro | Ograniczone próby Pro |
| Dwukierunkowa synchronizacja danych | CSV, XLSX, lokalne obrazy ZIP, Google Sheets, Notion, Airtable i JSON REST API (tekst, Markdown, wypełnienia obraz/SVG, warianty i widoczność) | Eksport i ponowny import tekstu CSV / XLSX / JSON / DOCX |
| Interaktywny wizualny przegląd HTML offline | Samodzielny plik HTML offline, w którym klienci/PM edytują teksty wprost na ekranach bez licencji Figma + scalanie JSON od wielu recenzentów i Copy Changelog | Przegląd oparty na arkuszach i dokumentach |
| Lokalizacja, Auto-Fit i String Variables | Klonowanie XLSX/XLIFF, Longest Text, ochrona przed przepełnieniem Auto-Fit, dwukierunkowe String Variables, Virtual Locale Switcher, zrzuty ASO oraz RTL arabski/hebrajski | Przepływy lokalizacyjne XLIFF / CSV |
| i18n dla programistów i PR w Git | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + bezpośrednia synchronizacja PR/MR GitHub/GitLab | Eksporty JSON / CSV / XLIFF |
| OCR offline, zgodność z EAA i produkcja | OCR offline w 8 językach, testy EAA dla powiększenia 125%–200% i Alt Text, sprawdzanie pisowni w 12 językach, przepisywanie AI BYOK, PDF do druku CMYK, tabele i 9 wykresów wektorowych | Sprawdzanie pisowni i eksporty dokumentów |
| Aktywacja i języki interfejsu | Bez Figma OAuth (bezpośrednie wklejenie klucza) · 12 oficjalnych języków UI | Angielski interfejs UI |

*Ceny konkurencji odzwierciedlają publicznie podawane stawki standardowe w chwili pisania i mogą ulec zmianie. Dostępność funkcji w CopyParcel zależy od planu, hosta edytora oraz danych wejściowych.*

---

## 6. Najczęstsze pytania (FAQ)

### Jakie formaty plików lokalizacyjnych dla programistów są obsługiwane?

CopyParcel obsługuje dwukierunkowy import i eksport dla i18next JSON, Android XML, iOS .strings i .xcstrings, Flutter .arb, a także XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown i DOCX.

### Czy mogę czysto przygotować zlokalizowane zrzuty ekranu App Store / ASO?

Tak. Użyj Virtual Locale Switcher i wielojęzycznego klonowania z Auto-Fit do wygenerowania zlokalizowanych ramek ASO — a następnie połącz z FrameParcel, aby wsadowo wyeksportować skompresowane zestawy PNG/WebP/AVIF podzielone na foldery języków.

### Czy CopyParcel przechowuje mój token GitHub/GitLab lub klucz API AI?

Nie. Tokeny oraz opcjonalne klucze AI BYOK pozostają lokalnie i łączą się bezpośrednio z Twojego urządzenia z GitHubem, GitLabem lub wybranym dostawcą AI.

---

## 7. Powiązane darmowe materiały

- [Kalkulator tekstu UI](https://www.hldlens.com/pl/tools/ui-text-expansion-checker)
- [Recenzja HTML offline](https://www.hldlens.com/pl/guides/figma-offline-review-html)
- [Sync Sheets i Notion](https://www.hldlens.com/pl/guides/figma-sheets-notion-sync)
- [vs CopyDoc](https://www.hldlens.com/pl/compare/copydoc)
- [CopyParcel (Polski)](https://www.hldlens.com/pl/copyparcel) · [FrameParcel (Polski)](https://www.hldlens.com/pl/frameparcel)

## Licencja

Tabele referencyjne i dane w tym repozytorium udostępniono w domenie publicznej na licencji [CC0 1.0 Universal](./LICENSE).
