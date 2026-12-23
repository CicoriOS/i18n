import { CATALOG_LOCALES, RTL_LOCALES } from "../src/index";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dir, "..");
const SOURCE = "zh-Hans";
const NAMESPACES = ["common", "workbench", "coda", "canvas", "stage", "chorus"];
/** RTL rollout: these namespaces ship ar; Coda and Stage stay on the base locale set for now. */
const RTL_NAMESPACES: Record<string, true> = { common: true, workbench: true, canvas: true, chorus: true };
const BASE_LOCALES = CATALOG_LOCALES.filter(locale => !(RTL_LOCALES as readonly string[]).includes(locale));
const requiredLocales = (namespace: string) =>
  (RTL_NAMESPACES[namespace] ? CATALOG_LOCALES : BASE_LOCALES).filter(locale => locale !== SOURCE);
const BRAND = /Cicori (?:Coda|Canvas|Stage|Chorus)|开元立方|画卷/;
const PLACEHOLDER = /\{([a-zA-Z0-9_]+)\}/g;
const PLURAL_KEY = /^(.*)\.(zero|one|two|few|many|other)$/;
const LOCALE_TAG: Record<string, string> = {
  "zh-Hans": "zh",
  "zh-Hant": "zh",
  "yue-Hant": "yue",
  "uz-Latn": "uz",
  "kk-Cyrl": "kk",
};
const pluralCategories = new Map<string, readonly string[]>();
function categoriesFor(locale: string): readonly string[] {
  let categories = pluralCategories.get(locale);
  if (!categories) {
    categories = new Intl.PluralRules(LOCALE_TAG[locale] ?? locale).resolvedOptions().pluralCategories;
    pluralCategories.set(locale, categories);
  }
  return categories;
}

const errors: string[] = [];

async function loadMessages(locale: string, namespace: string): Promise<Record<string, string>> {
  const path = join(ROOT, "messages", locale, `${namespace}.json`);
  let raw: string;
  try {
    raw = await readFile(path, "utf8");
  } catch {
    errors.push(`missing message file: messages/${locale}/${namespace}.json`);
    return {};
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    errors.push(`invalid JSON: messages/${locale}/${namespace}.json (${(error as Error).message})`);
    return {};
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    errors.push(`expected object: messages/${locale}/${namespace}.json`);
    return {};
  }
  const entries: Record<string, string> = {};
  for (const [key, value] of Object.entries(parsed)) {
    if (typeof value !== "string") {
      errors.push(`non-string value: messages/${locale}/${namespace}.json#${key}`);
      continue;
    }
    if (value.trim() === "") errors.push(`empty value: messages/${locale}/${namespace}.json#${key}`);
    if (BRAND.test(value)) errors.push(`brand name must be hardcoded in product code: messages/${locale}/${namespace}.json#${key}`);
    entries[key] = value;
  }
  return entries;
}

async function checkNamespace(namespace: string): Promise<void> {
  const source = await loadMessages(SOURCE, namespace);
  const sourceKeys = Object.keys(source).sort();
  const sourceKeySet = new Set(sourceKeys);
  const variantBase = (key: string): { base: string; category: string } | undefined => {
    const match = PLURAL_KEY.exec(key);
    if (!match || !sourceKeySet.has(match[1]!)) return undefined;
    return { base: match[1]!, category: match[2]! };
  };
  const placeholders = (value: string) => [...value.matchAll(PLACEHOLDER)].map((m) => m[1]!).sort().join("\0");
  for (const locale of requiredLocales(namespace)) {
    const translated = await loadMessages(locale, namespace);
    const translatedKeys = Object.keys(translated).sort();
    for (const key of sourceKeys) {
      if (!(key in translated)) errors.push(`missing ${locale} translation: ${namespace}#${key}`);
    }
    const variantsByFamily = new Map<string, Map<string, string>>();
    for (const key of translatedKeys) {
      if (key in source) continue;
      const variant = variantBase(key);
      if (!variant) {
        errors.push(`extra ${locale} key without ${SOURCE} source: ${namespace}#${key}`);
        continue;
      }
      if (!categoriesFor(locale).includes(variant.category)) {
        errors.push(`invalid plural category for ${locale}: ${namespace}#${key}`);
        continue;
      }
      const sourceValue = source[variant.base]!;
      if (placeholders(sourceValue) !== placeholders(translated[key]!)) {
        errors.push(`placeholder mismatch: ${namespace}#${key} (${SOURCE}: ${placeholders(sourceValue) || "none"}; ${locale}: ${placeholders(translated[key]!) || "none"})`);
      }
      let categories = variantsByFamily.get(variant.base);
      if (!categories) variantsByFamily.set(variant.base, categories = new Map());
      categories.set(variant.category, key);
    }
    for (const [family, variants] of variantsByFamily) {
      for (const category of categoriesFor(locale)) {
        if (!variants.has(category)) errors.push(`missing ${locale} plural category "${category}": ${namespace}#${family}`);
      }
    }
    for (const key of sourceKeys) {
      if (!(key in translated)) continue;
      if (placeholders(source[key]!) !== placeholders(translated[key]!)) {
        errors.push(`placeholder mismatch: ${namespace}#${key} (${SOURCE}: ${placeholders(source[key]!) || "none"}; ${locale}: ${placeholders(translated[key]!) || "none"})`);
      }
    }
  }
}

async function listMarkdown(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries.filter((e) => e.isFile() && e.name.endsWith(".md") && e.name !== "README.md").map((e) => e.name).sort();
  } catch {
    return [];
  }
}

async function checkLegal(): Promise<void> {
  const sourceDir = join(ROOT, "legal", SOURCE);
  const sourceDocs = await listMarkdown(sourceDir);
  for (const locale of ["en"]) {
    const localeDir = join(ROOT, "legal", locale);
    const translatedDocs = await listMarkdown(localeDir);
    for (const doc of sourceDocs) {
      if (!translatedDocs.includes(doc)) {
        errors.push(`missing ${locale} legal document: legal/${locale}/${doc}`);
        continue;
      }
      const content = await readFile(join(localeDir, doc), "utf8");
      if (content.trim() === "") errors.push(`empty legal document: legal/${locale}/${doc}`);
    }
    for (const doc of translatedDocs) {
      if (!sourceDocs.includes(doc)) errors.push(`legal document without ${SOURCE} source: legal/${locale}/${doc}`);
    }
  }
}

for (const namespace of NAMESPACES) await checkNamespace(namespace);
await checkLegal();

if (errors.length > 0) {
  for (const error of errors) console.error(`✗ ${error}`);
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}

console.log(`✓ ${NAMESPACES.length} namespaces checked (${SOURCE} → base locales + RTL on ${Object.keys(RTL_NAMESPACES).join(", ")}), legal documents paired.`);
