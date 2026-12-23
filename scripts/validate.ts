import { CATALOG_LOCALES } from "../src/index";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dir, "..");
const SOURCE = "zh-Hans";
const REQUIRED = CATALOG_LOCALES.filter(locale => locale !== SOURCE);
const NAMESPACES = ["common", "workbench", "coda", "canvas", "stage", "chorus"];
const BRAND = /Cicori (?:Coda|Canvas|Stage|Chorus)|开元立方|画卷/;
const PLACEHOLDER = /\{([a-zA-Z0-9_]+)\}/g;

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
  for (const locale of REQUIRED) {
    const translated = await loadMessages(locale, namespace);
    const translatedKeys = Object.keys(translated).sort();
    for (const key of sourceKeys) {
      if (!(key in translated)) errors.push(`missing ${locale} translation: ${namespace}#${key}`);
    }
    for (const key of translatedKeys) {
      if (!(key in source)) errors.push(`extra ${locale} key without ${SOURCE} source: ${namespace}#${key}`);
    }
    for (const key of sourceKeys) {
      if (!(key in translated)) continue;
      const a = [...source[key]!.matchAll(PLACEHOLDER)].map((m) => m[1]!).sort();
      const b = [...translated[key]!.matchAll(PLACEHOLDER)].map((m) => m[1]!).sort();
      if (a.join("\0") !== b.join("\0")) {
        errors.push(`placeholder mismatch: ${namespace}#${key} (${SOURCE}: ${a.join(",") || "none"}; ${locale}: ${b.join(",") || "none"})`);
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

console.log(`✓ ${NAMESPACES.length} namespaces checked (${SOURCE} → ${REQUIRED.join(", ")}), legal documents paired.`);
