#!/usr/bin/env node
/**
 * Zero-dependency UI Text Expansion & Overflow Risk Checker CLI for i18n JSON / Flutter ARB files.
 * Dedicated to the public domain under CC0 1.0 Universal.
 *
 * Interactive browser checker (12 languages, no signup):
 *   https://www.hldlens.com/tools/ui-text-expansion-checker
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, "../data/ui-text-expansion-rates.json");

function loadSpecs() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function effectiveRatio(spec, sourceLen) {
  const shortFactor = sourceLen <= 10 ? 1 : sourceLen <= 20 ? 0.5 : 0;
  return spec.base_ratio + spec.short_boost * shortFactor;
}

function formatPct(ratio) {
  const pct = Math.round((ratio - 1) * 100);
  return `${pct > 0 ? "+" : ""}${pct}%`;
}

function flattenStrings(obj, prefix = "", out = []) {
  if (typeof obj === "string") {
    out.push({ key: prefix || "text", value: obj });
    return out;
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith("@")) continue; // Skip Flutter ARB metadata keys
    const nextKey = prefix ? `${prefix}.${k}` : k;
    flattenStrings(v, nextKey, out);
  }
  return out;
}

function inferComponent(key, text, override) {
  if (override) return override;
  const lower = key.toLowerCase();
  if (/tab|nav|segment/.test(lower)) return "tab";
  if (/btn|button|cta|action|submit|save|cancel|delete|confirm/.test(lower)) return "button";
  if (/title|heading|hero|h1|h2/.test(lower)) return "heading";
  if (/label|field|input|placeholder/.test(lower)) return "label";
  return text.trim().length <= 16 ? "button" : "label";
}

function printHelp() {
  console.log(`Figma / Engineering UI Text Expansion & Overflow Risk Checker (Zero-Dependency CLI)

Usage:
  node scripts/check-i18n-expansion.mjs <path/to/en.json> [--component button|tab|label|heading] [--locales de,fr,es,pl,ar] [--json] [--fail-on-overflow]
  node scripts/check-i18n-expansion.mjs --text "Save changes" [--component button] [--json]

Examples:
  node scripts/check-i18n-expansion.mjs examples/sample-en.json
  node scripts/check-i18n-expansion.mjs examples/sample-en.json --locales de,fr,ar --fail-on-overflow
  node scripts/check-i18n-expansion.mjs --text "Export PDF" --component button

Interactive browser checker (no signup, 12 languages):
  https://www.hldlens.com/tools/ui-text-expansion-checker`);
}

function parseArgs(argv) {
  const opts = { json: false, failOnOverflow: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") opts.help = true;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--fail-on-overflow") opts.failOnOverflow = true;
    else if (arg === "--text" || arg === "-t") opts.text = argv[++i];
    else if (arg === "--component" || arg === "-c") opts.component = argv[++i];
    else if (arg === "--locales" || arg === "-l") opts.locales = argv[++i].split(",").map((s) => s.trim()).filter(Boolean);
    else if (!arg.startsWith("-") && !opts.file) opts.file = arg;
    else throw new Error(`Unknown option: ${arg}`);
  }
  return opts;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || (!opts.file && !opts.text)) {
    printHelp();
    process.exit(opts.help ? 0 : 1);
  }

  const data = loadSpecs();
  const validComponents = Object.keys(data.risk_thresholds);
  if (opts.component && !validComponents.includes(opts.component)) {
    throw new Error(`Invalid --component "${opts.component}". Valid values: ${validComponents.join(", ")}`);
  }

  const targetLocales = opts.locales
    ? data.locales.filter((l) => opts.locales.some((code) => code.toLowerCase() === l.locale.toLowerCase()))
    : data.locales;
  if (targetLocales.length === 0) {
    throw new Error(`No matching locales found. Available: ${data.locales.map((l) => l.locale).join(", ")}`);
  }

  let entries;
  if (opts.text) {
    entries = [{ key: "input", value: opts.text }];
  } else {
    const raw = JSON.parse(fs.readFileSync(path.resolve(opts.file), "utf8"));
    entries = flattenStrings(raw);
  }

  const report = entries.map((entry) => {
    const trimmed = entry.value.trim();
    const len = Math.max(1, trimmed.length);
    const component = inferComponent(entry.key, trimmed, opts.component);
    const threshold = data.risk_thresholds[component];
    let worst = null;
    const byLocale = targetLocales.map((spec) => {
      const ratio = effectiveRatio(spec, len);
      const estChars = Math.max(1, Math.round(len * ratio));
      const risk =
        ratio >= threshold.overflow_ratio ? "OVERFLOW" : ratio >= threshold.watch_ratio ? "WATCH" : "SAFE";
      const item = { locale: spec.locale, direction: spec.direction, delta: formatPct(ratio), est_chars: estChars, risk };
      if (!worst || ratio > worst.ratio) worst = { ...item, ratio };
      return item;
    });
    return {
      key: entry.key,
      source: trimmed,
      source_chars: trimmed.length,
      component,
      worst_locale: worst.locale,
      worst_delta: worst.delta,
      worst_est_chars: worst.est_chars,
      risk: worst.risk,
      rtl_present: targetLocales.some((l) => l.direction === "RTL"),
      locales: byLocale,
    };
  });

  const overflowCount = report.filter((r) => r.risk === "OVERFLOW").length;
  const watchCount = report.filter((r) => r.risk === "WATCH").length;

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          summary: { total: report.length, overflow: overflowCount, watch: watchCount, safe: report.length - overflowCount - watchCount },
          interactive_checker: "https://www.hldlens.com/tools/ui-text-expansion-checker",
          items: report,
        },
        null,
        2,
      ),
    );
  } else {
    console.log(`| Key | Source (chars) | Component | Worst Expansion | Risk |`);
    console.log(`| --- | --- | --- | --- | --- |`);
    for (const r of report) {
      const src = r.source.replace(/\|/g, "\\|");
      console.log(
        `| \`${r.key}\` | ${src} (${r.source_chars}) | ${r.component} | ${r.worst_locale}: ${r.worst_est_chars} chars (${r.worst_delta}) | **${r.risk}** |`,
      );
    }
    console.log(`\nSummary: ${report.length} strings scanned — ${overflowCount} OVERFLOW, ${watchCount} WATCH, ${report.length - overflowCount - watchCount} SAFE.`);
    if (targetLocales.some((l) => l.direction === "RTL")) {
      console.log(`RTL note: Arabic/Hebrew selected — verify Auto Layout mirroring and directional icons.`);
    }
    console.log(`Visual browser preview: https://www.hldlens.com/tools/ui-text-expansion-checker`);
  }

  if (opts.failOnOverflow && overflowCount > 0) {
    process.exit(1);
  }
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
