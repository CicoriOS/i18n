export type Locale = string;
export const CATALOG_LOCALES = ["zh-Hans","en","yue-Hant","zh-Hant","ru","uk","uz-Latn","kk-Cyrl","tr","ar"] as const;
export type CatalogLocale = typeof CATALOG_LOCALES[number];
/** Locales written right-to-left. The RTL rollout covers Arabic in Canvas, Conduit, and Chorus international web-user. */
export const RTL_LOCALES = ["ar"] as const;
export type Messages = Readonly<Record<string, string>>;

export function isCatalogLocale(value: string): value is CatalogLocale {
  return (CATALOG_LOCALES as readonly string[]).includes(value);
}

/** True for supported RTL locales and RTL language tags (for example `ar-SA`). */
export function isRtlLocale(locale: string): boolean {
  const language = locale.trim().replaceAll("_", "-").split("-")[0]?.toLowerCase();
  return language === "ar";
}

export function textDirection(locale: string): "rtl" | "ltr" {
  return isRtlLocale(locale) ? "rtl" : "ltr";
}

/** Resolve a BCP-47/OS locale tag to a supported catalog locale. */
export function matchLocale(tag: string | null | undefined): CatalogLocale | undefined {
  if (!tag) return undefined;
  const normalized = tag.trim().split(/[.@]/)[0]!.replaceAll("_", "-").toLowerCase();
  if (!normalized || normalized === "c" || normalized === "posix") return undefined;
  const [language, script, region] = normalized.split("-");
  switch (language) {
    case "yue": return "yue-Hant";
    case "zh":
      if (script === "hans") return "zh-Hans";
      if (script === "yue") return "yue-Hant";
      return script === "hant" || ["tw", "hk", "mo"].includes(region ?? script ?? "") ? "zh-Hant" : "zh-Hans";
    case "uz": return "uz-Latn";
    case "kk": return "kk-Cyrl";
    case "ar": return "ar";
    case "ru": case "uk": case "tr": return language;
    default: return "en";
  }
}

/** Resolve an explicit user preference or the system tag with a product fallback. */
export function resolveLocale(
  preference: "system" | CatalogLocale,
  systemLocale?: string | null,
  fallback: CatalogLocale = "zh-Hans",
): CatalogLocale {
  return preference === "system" ? (matchLocale(systemLocale) ?? fallback) : preference;
}

export interface CreateI18nOptions {
  locale: Locale;
  messages: Readonly<Record<Locale, Messages | undefined>>;
  /** Fallback locale, default `"en"`. */
  fallback?: Locale;
  /** Throw on missing keys; use in development and tests. */
  strict?: boolean;
  onMissing?: (key: string, locale: Locale) => void;
}

export interface I18n {
  readonly locale: Locale;
  readonly fallback: Locale;
  has(key: string): boolean;
  t(key: string, params?: Record<string, string | number>): string;
  tp(key: string, count: number, params?: Record<string, string | number>): string;
}

const PLACEHOLDER = /\{([a-zA-Z0-9_]+)\}/g;

export function formatMessage(template: string, params?: Record<string, string | number>): string {
  if (!params) return template;
  return template.replace(PLACEHOLDER, (match, name: string) => {
    const value = params[name];
    return value === undefined ? match : String(value);
  });
}

export function pluralKey(key: string, locale: Locale, count: number): string {
  const category = new Intl.PluralRules(locale).select(count);
  return `${key}.${category}`;
}

export function createI18n(options: CreateI18nOptions): I18n {
  const { locale, messages, strict = false, onMissing } = options;
  const fallback = options.fallback ?? "en";

  const lookup = (key: string): string | undefined => {
    const current = messages[locale]?.[key];
    if (current !== undefined) return current;
    if (locale === "yue-Hant" && messages["zh-Hant"]?.[key] !== undefined) return messages["zh-Hant"]![key];
    const source = messages[locale === "zh-Hant" || locale === "yue-Hant" ? "zh-Hans" : fallback]?.[key] ?? messages["zh-Hans"]?.[key];
    if (source !== undefined) return source;
    return undefined;
  };

  const translate = (key: string, params?: Record<string, string | number>): string => {
    const template = lookup(key);
    if (template === undefined) {
      onMissing?.(key, locale);
      if (strict) throw new Error(`Missing i18n key "${key}" for locale "${locale}"`);
      return key;
    }
    return formatMessage(template, params);
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const count = typeof params?.count === "number"
      ? params.count
      : typeof params?.n === "number"
        ? params.n
        : undefined;
    if (count !== undefined) {
      const categoryKey = pluralKey(key, locale, count);
      if (lookup(categoryKey) !== undefined) return translate(categoryKey, params);
      const otherKey = `${key}.other`;
      if (lookup(otherKey) !== undefined) return translate(otherKey, params);
    }
    return translate(key, params);
  };

  return {
    locale,
    fallback,
    has: (key) => lookup(key) !== undefined,
    t,
    tp: (key, count, params) => {
      const categoryKey = pluralKey(key, locale, count);
      const otherKey = `${key}.other`;
      const selected = lookup(categoryKey) !== undefined ? categoryKey : lookup(otherKey) !== undefined ? otherKey : key;
      return translate(selected, { ...params, count });
    },
  };
}
