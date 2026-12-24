> **Idiomas:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · [Español (LATAM)](./README.es-419.md) · **Português (BR)** · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Checklist de Figma: expansão de texto de UI, RTL e formatos i18n multilíngues

Mantenha layouts do Figma e código i18n de produção em sintonia sem pagar $200/mês em SaaS de localização na nuvem. Clone frames localizados com prevenção de estouro Auto-Fit, espelhe árabe/hebraico RTL e sincronize i18next, iOS, Android ou Flutter direto para PRs no Git.

- **Verificador interativo (grátis, sem cadastro, 12 idiomas):** [Expansão de texto UI](https://www.hldlens.com/pt-br/tools/ui-text-expansion-checker)
- **Conjuntos de dados (CSV / JSON):** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Guia passo a passo:** [Localização e Git PR](https://www.hldlens.com/pt-br/guides/figma-localization-git-pr)

---

## 1. Multiplicadores de expansão de texto de UI vs inglês (12 idiomas)

Rótulos curtos em inglês expandem muito mais na tradução do que parágrafos longos. Projete botões e abas no Auto Layout considerando a coluna **Curto (1–10 car.)**.

| Locale | Idioma | Direção | Curto (1–10 car.) | Médio (11–20 car.) | Longo (>20 car.) |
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

### Limites de risco de estouro por componente

| Componente de UI | Atenção | Risco de estouro |
| --- | --- | --- |
| **Abas / Segmented Controls** | `+12%` (1,12×) | `+26%` (1,26×) |
| **Botões / CTAs** | `+15%` (1,15×) | `+32%` (1,32×) |
| **Rótulos de formulário** | `+22%` (1,22×) | `+40%` (1,40×) |
| **Títulos e cabeçalhos** | `+25%` (1,25×) | `+45%` (1,45×) |

---

## 2. Regras de espelhamento RTL (árabe e hebraico)

| Elemento de UI | Espelhar em RTL? | Regra |
| --- | --- | --- |
| Auto Layout horizontal (navegação, cards, formulários) | **Sim** | Ações principais e ícones iniciais vão para a direita |
| Textos alinhados à esquerda | **Sim** | Alinhar à direita; manter títulos centralizados no centro |
| Ícones direcionais (setas, chevrons, barras de progresso) | **Sim** | Avançar aponta para a esquerda em RTL |
| Controles de mídia (play, pause, linha do tempo) | **Não** | A reprodução continua da esquerda para a direita |
| Logos, relógios, checks, telefones, URLs, código | **Não** | Preservar direção LTR |

---

## 3. Referência de formatos i18n para engenharia

| Plataforma | Formato padrão | Placeholders | Plurais |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` ou ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / Tradutores** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | Unidades origem/destino |

---

## 4. Fluxo de localização e PRs no Git com Figma

1. **Teste os limites do layout antes de traduzir** — Rode grátis dentro do Figma a pseudolocalização de 1 frame, a checagem Longest Text e as verificações EAA de zoom 125%–200% e Alt Text para pegar botões apertados cedo.
2. **Clone frames multi-idioma e sincronize Figma String Variables** — Importe XLSX ou XLIFF 1.2/2.0 para clonar frames localizados com predefinições de fonte Auto-Fit, inverta telas em árabe/hebreu com espelhamento RTL, pré-visualize no Virtual Locale Switcher ou atualize Figma String Variables nos dois sentidos.
3. **Rode o QA: auditoria de 10 itens, ortografia em 12 idiomas e terminologia** — Verifique estouro de texto, placeholders, textos fixos não vinculados e consistência terminológica da marca — ou use reescrita com IA BYOK seguindo diretrizes de Brand Voice.
4. **Envie arquivos i18n limpos direto para PRs no GitHub ou GitLab** — Exporte ou puxe i18next JSON, Android XML, iOS .strings/.xcstrings e Flutter .arb, e abra pull/merge requests bidirecionais no GitHub/GitLab diretamente da sua máquina.

> Local-first e sem Figma OAuth: varredura, comparações (diffs), OCR offline e exportações rodam localmente dentro do Figma Desktop. Seus textos, planilhas e chaves de IA BYOK opcionais nunca são enviados aos servidores da HLDLens.

---

## 5. Comparação de recursos e preços

Compare o que um assento do CopyParcel oferece frente a pagar $29/mês ($299/ano) ou empilhar assinaturas separadas de sincronização, revisão e localização.

| Capacidade | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Preço Pro mensal (por assento) | $14.90 / mês (impostos aplicáveis incluídos) | $29 / mês (tarifa pública listada) |
| Preço Pro anual (por assento) | $142.80 / ano ($11.90/mês, impostos incluídos + 1 mês bônus = 13 meses no primeiro ano) | $299 / ano (tarifa pública listada) |
| Ferramentas grátis para sempre e teste | Localizar e substituir ilimitado, Copy Workspace, 16 geradores //fake.*, 10 auditorias somente leitura, pseudolocalização de 1 frame, HTML de revisão de 2 frames + 6 testes completos do Pro | Testes Pro limitados |
| Sincronização bidirecional de dados | CSV, XLSX, imagens ZIP locais, Google Sheets, Notion, Airtable e APIs REST JSON (texto, Markdown, preenchimentos de imagem/SVG, variantes e visibilidade) | Exportação e reimportação de texto CSV / XLSX / JSON / DOCX |
| HTML de revisão visual interativa offline | HTML autônomo offline onde clientes e PMs editam copy direto nas telas sem assento no Figma + mesclagem JSON de vários revisores e Copy Changelog | Fluxos de revisão por planilhas e documentos |
| Localização, Auto-Fit e String Variables | Clonagem XLSX/XLIFF, Longest Text, prevenção de estouro Auto-Fit, String Variables bidirecionais, Virtual Locale Switcher, capturas ASO e RTL árabe/hebraico | Fluxos de localização XLIFF / CSV |
| i18n de engenharia e PRs no Git | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + sincronização direta com PR/MR do GitHub/GitLab | Exportações JSON / CSV / XLIFF |
| OCR offline, conformidade EAA e produção | OCR offline em 8 idiomas, zoom EAA 125%–200% e verificação de Alt Text, corretor ortográfico em 12 idiomas, reescrita com IA BYOK, PDF CMYK para impressão, tabelas e 9 gráficos vetoriais | Corretor ortográfico e exportação de documentos |
| Ativação e idiomas da interface | Sem Figma OAuth (cole a chave diretamente) · 12 idiomas oficiais de interface | Interface em inglês |

*Os preços do concorrente refletem tarifas padrão publicadas na data de redação e podem mudar. A disponibilidade de recursos no CopyParcel depende do seu plano, do editor anfitrião e dos dados de entrada.*

---

## 6. Perguntas frequentes

### Quais formatos de arquivo de localização para engenharia são suportados?

O CopyParcel suporta importação e exportação bidirecional para i18next JSON, Android XML, iOS .strings e .xcstrings, Flutter .arb, além de XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown e DOCX.

### Posso gerar capturas de tela da App Store / ASO localizadas de forma organizada?

Sim. Use o Virtual Locale Switcher e a clonagem multi-idioma com Auto-Fit do CopyParcel para gerar os frames ASO localizados — e depois combine com o FrameParcel para exportar em lote pacotes comprimidos PNG/WebP/AVIF organizados em pastas por idioma.

### O CopyParcel armazena meu token do GitHub/GitLab ou minha chave de API de IA?

Não. Tokens e chaves opcionais de IA BYOK permanecem locais e se comunicam diretamente do seu dispositivo com GitHub, GitLab ou o provedor de IA escolhido.

---

## 7. Recursos gratuitos relacionados

- [Expansão de texto UI](https://www.hldlens.com/pt-br/tools/ui-text-expansion-checker)
- [Revisão HTML offline](https://www.hldlens.com/pt-br/guides/figma-offline-review-html)
- [Sync Sheets e Notion](https://www.hldlens.com/pt-br/guides/figma-sheets-notion-sync)
- [vs CopyDoc](https://www.hldlens.com/pt-br/compare/copydoc)
- [CopyParcel (Português (BR))](https://www.hldlens.com/pt-br/copyparcel) · [FrameParcel (Português (BR))](https://www.hldlens.com/pt-br/frameparcel)

## Licença

As tabelas de referência e dados deste repositório estão em domínio público sob [CC0 1.0 Universal](./LICENSE).
