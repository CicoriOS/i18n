export type Locale = string;
export type Messages = Readonly<Record<string, string>>;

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
    const source = messages[fallback]?.[key];
    if (source !== undefined) return source;
    return undefined;
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const template = lookup(key);
    if (template === undefined) {
      onMissing?.(key, locale);
      if (strict) throw new Error(`Missing i18n key "${key}" for locale "${locale}"`);
      return key;
    }
    return formatMessage(template, params);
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
      return t(selected, { ...params, count });
    },
  };
}
