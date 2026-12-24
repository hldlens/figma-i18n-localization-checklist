> **Idiomas:** [English](./README.md) · [Deutsch](./README.de.md) · [Français](./README.fr.md) · [Nederlands](./README.nl.md) · [Español (ES)](./README.es-ES.md) · **Español (LATAM)** · [Português (BR)](./README.pt-BR.md) · [Polski](./README.pl.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md)

# Checklist de Figma: expansión de texto UI, RTL y formatos i18n multilingües

Mantén los diseños de Figma y el código i18n de producción perfectamente alineados sin pagar $200/mes por un SaaS de localización en la nube. Clona marcos localizados con prevención de desbordamiento Auto-Fit, refleja RTL árabe/hebreo y sincroniza i18next, iOS, Android o Flutter directo a PRs de Git.

- **Verificador interactivo (gratis, sin registro, 12 idiomas):** [Expansión de texto UI](https://www.hldlens.com/es-419/tools/ui-text-expansion-checker)
- **Datasets descargables (CSV / JSON):** [`data/ui-text-expansion-rates.csv`](./data/ui-text-expansion-rates.csv) · [`data/ui-text-expansion-rates.json`](./data/ui-text-expansion-rates.json)
- **Guía paso a paso:** [Localización y PR Git](https://www.hldlens.com/es-419/guides/figma-localization-git-pr)

---

## 1. Multiplicadores de expansión de texto UI frente al inglés (12 idiomas)

Los textos cortos en inglés crecen mucho más al traducirse que los párrafos largos. Dimensiona botones y pestañas de Auto Layout usando la columna **Corto (1–10 car.)**.

| Locale | Idioma | Dirección | Corto (1–10 car.) | Medio (11–20 car.) | Largo (>20 car.) |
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

### Umbrales de riesgo de desborde por componente

| Componente UI | Revisar | Riesgo de desborde |
| --- | --- | --- |
| **Pestañas / Segmented Controls** | `+12%` (1.12×) | `+26%` (1.26×) |
| **Botones / CTA** | `+15%` (1.15×) | `+32%` (1.32×) |
| **Etiquetas de formulario** | `+22%` (1.22×) | `+40%` (1.40×) |
| **Títulos y encabezados** | `+25%` (1.25×) | `+45%` (1.45×) |

---

## 2. Reglas de espejo RTL para árabe y hebreo

| Elemento UI | ¿Invertir en RTL? | Regla |
| --- | --- | --- |
| Auto Layout horizontal (menús, tarjetas, formularios) | **Sí** | Acciones principales e íconos pasan al borde derecho |
| Textos alineados a la izquierda | **Sí** | Alinear a la derecha; mantener centrados los títulos centrados |
| Íconos direccionales (flechas, chevrones, progreso) | **Sí** | Avanzar apunta hacia la izquierda en RTL |
| Controles multimedia (play, pausa, línea de tiempo) | **No** | La reproducción se mantiene de izquierda a derecha |
| Logos, relojes, checks, teléfonos, URLs, código | **No** | Mantener dirección LTR |

---

## 3. Referencia rápida de formatos i18n para ingeniería

| Plataforma | Formato estándar | Variables | Plurales |
| --- | --- | --- | --- |
| **Web (React / Vue / Next.js)** | `i18next JSON` | `{{count}}`, `{{name}}` | `_one`/`_other` o ICU |
| **Android** | `strings.xml` | `%1$s`, `%2$d` | `<plurals>` |
| **iOS / macOS** | `.xcstrings` / `.strings` | `%@`, `%lld` | String Catalog |
| **Flutter / Dart** | `.arb` | `{count}` | ICU MessageFormat |
| **TMS / Traductores** | `XLIFF 1.2 / 2.0` | `<ph>` / `<x/>` | Unidades origen/destino |

---

## 4. Flujo de localización y PRs de Git en Figma

1. **Pon a prueba los límites del diseño antes de traducir** — Ejecuta gratis dentro de Figma la pseudolocalización de 1 marco, la verificación Longest Text y los controles EAA de zoom 125%–200% y Alt Text para detectar botones ajustados a tiempo.
2. **Clona marcos multilingües y sincroniza Figma String Variables** — Importa XLSX o XLIFF 1.2/2.0 para clonar marcos localizados con preajustes tipográficos Auto-Fit, invierte pantallas en árabe/hebreo con espejo RTL, previsualiza con Virtual Locale Switcher o actualiza Figma String Variables en ambos sentidos.
3. **Ejecuta control de calidad: auditoría de 10 puntos, ortografía en 12 idiomas y terminología** — Detecta desbordamientos de texto, marcadores de posición, textos fijos sin enlazar y consistencia terminológica de marca, o usa reescritura con IA BYOK con reglas de Brand Voice.
4. **Envía archivos i18n limpios directo a PRs de GitHub o GitLab** — Exporta o descarga i18next JSON, Android XML, iOS .strings/.xcstrings y Flutter .arb, y abre solicitudes de pull/merge bidireccionales en GitHub/GitLab directamente desde tu computadora.

> Local-first y sin Figma OAuth: el escaneo, las comparaciones, el OCR sin conexión y las exportaciones se ejecutan de forma local dentro de Figma Desktop. Tus textos, hojas de cálculo y claves de IA BYOK opcionales nunca se suben a los servidores de HLDLens.

---

## 5. Comparación de funciones y precios

Compara lo que cubre un asiento de CopyParcel frente a pagar $29/mes ($299/año) o acumular suscripciones separadas de sincronización, revisión y localización.

| Capacidad | CopyParcel (HLDLens) | CopyDoc Text Kit |
| --- | --- | --- |
| Precio Pro mensual (por asiento) | $14.90 / mes (impuestos aplicables incluidos) | $29 / mes (tarifa pública publicada) |
| Precio Pro anual (por asiento) | $142.80 / año ($11.90/mes, impuestos incluidos + 1 mes adicional = 13 meses el primer año) | $299 / año (tarifa pública publicada) |
| Herramientas gratis para siempre y prueba | Buscar y reemplazar ilimitado, Copy Workspace, 16 generadores //fake.*, 10 auditorías de solo lectura, pseudolocalización de 1 marco, HTML de revisión de 2 marcos + 6 pruebas completas de Pro | Pruebas Pro limitadas |
| Sincronización bidireccional de datos | CSV, XLSX, imágenes ZIP locales, Google Sheets, Notion, Airtable y API REST JSON (texto, Markdown, rellenos de imagen/SVG, variantes y visibilidad) | Exportación y reimportación de texto CSV / XLSX / JSON / DOCX |
| HTML de revisión visual interactiva sin conexión | HTML independiente sin conexión donde clientes y PMs editan textos directo sobre las pantallas sin asiento de Figma + combinación JSON de varios revisores y Copy Changelog | Flujos de revisión con hojas de cálculo y documentos |
| Localización, Auto-Fit y String Variables | Clonación XLSX/XLIFF, Longest Text, prevención de desbordamiento Auto-Fit, String Variables bidireccionales, Virtual Locale Switcher, capturas ASO y RTL árabe/hebreo | Flujos de localización XLIFF / CSV |
| i18n para ingeniería y PRs en Git | i18next, Android XML, iOS .strings/.xcstrings, Flutter .arb + sincronización directa con PR/MR de GitHub/GitLab | Exportaciones JSON / CSV / XLIFF |
| OCR sin conexión, cumplimiento EAA y producción | OCR sin conexión en 8 idiomas, zoom EAA 125%–200% y verificación de Alt Text, corrector ortográfico en 12 idiomas, reescritura con IA BYOK, PDF CMYK para impresión, tablas y 9 gráficos vectoriales | Corrector ortográfico y exportación de documentos |
| Activación e idiomas de la interfaz | Sin Figma OAuth (pega la clave directamente) · 12 idiomas oficiales de interfaz | Interfaz en inglés |

*Los precios de la competencia reflejan las tarifas estándar publicadas al momento de redactar esta página y pueden cambiar. La disponibilidad de funciones en CopyParcel depende de tu plan, el editor anfitrión y los datos de entrada.*

---

## 6. Preguntas frecuentes

### ¿Qué formatos de archivo de localización para ingeniería son compatibles?

CopyParcel admite importación y exportación bidireccional para i18next JSON, Android XML, iOS .strings y .xcstrings, Flutter .arb, además de XLIFF 1.2/2.0, CSV, XLSX, JSON, Markdown y DOCX.

### ¿Puedo generar capturas de App Store / ASO localizadas de forma ordenada?

Sí. Usa Virtual Locale Switcher y la clonación multilingüe con Auto-Fit de CopyParcel para generar los marcos ASO localizados, y luego combínalo con FrameParcel para exportar por lotes paquetes comprimidos PNG/WebP/AVIF organizados en carpetas por idioma.

### ¿CopyParcel almacena mi token de GitHub/GitLab o mi clave API de IA?

No. Los tokens y las claves de IA BYOK opcionales permanecen en local y se comunican directamente desde tu dispositivo con GitHub, GitLab o el proveedor de IA que elijas.

---

## 7. Más recursos gratuitos

- [Expansión de texto UI](https://www.hldlens.com/es-419/tools/ui-text-expansion-checker)
- [Revisión HTML offline](https://www.hldlens.com/es-419/guides/figma-offline-review-html)
- [Sync Sheets y Notion](https://www.hldlens.com/es-419/guides/figma-sheets-notion-sync)
- [vs CopyDoc](https://www.hldlens.com/es-419/compare/copydoc)
- [CopyParcel (Español (LATAM))](https://www.hldlens.com/es-419/copyparcel) · [FrameParcel (Español (LATAM))](https://www.hldlens.com/es-419/frameparcel)

## Licencia

Las tablas de referencia y datasets de este repositorio son de dominio público bajo [CC0 1.0 Universal](./LICENSE).
