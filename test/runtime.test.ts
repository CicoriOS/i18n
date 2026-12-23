import { expect, test } from "bun:test";
import { createI18n, formatMessage, isRtlLocale, matchLocale, pluralKey, resolveLocale, textDirection } from "../src/index";

test("fills placeholders and leaves unknown ones untouched", () => {
  expect(formatMessage("进行了 {n} 次调用", { n: 3 })).toBe("进行了 3 次调用");
  expect(formatMessage("{a} {b}", { a: "x" })).toBe("x {b}");
});

test("uses the requested locale and falls back to the source locale", () => {
  const i18n = createI18n({
    locale: "en",
    fallback: "zh-Hans",
    messages: {
      "zh-Hans": { "common.action.cancel": "取消" },
      en: {},
    },
  });
  expect(i18n.t("common.action.cancel")).toBe("取消");
  expect(i18n.has("common.action.cancel")).toBe(true);
});

test("throws on missing keys in strict mode", () => {
  const i18n = createI18n({ locale: "en", messages: { en: {} }, strict: true });
  expect(() => i18n.t("common.missing")).toThrow('Missing i18n key "common.missing"');
});

test("matches supported locales from BCP-47 and OS locale tags", () => {
  expect(matchLocale("zh")).toBe("zh-Hans");
  expect(matchLocale("zh-CN")).toBe("zh-Hans");
  expect(matchLocale("zh_Hans_CN")).toBe("zh-Hans");
  expect(matchLocale("en-US")).toBe("en");
  expect(matchLocale("fr-FR")).toBe("en");
  expect(matchLocale("")).toBeUndefined();
  expect(resolveLocale("system", "zh-TW")).toBe("zh-Hant");
  expect(matchLocale("yue_HK.UTF-8")).toBe("yue-Hant");
  expect(matchLocale("zh-Hans-HK")).toBe("zh-Hans");
  expect(matchLocale("uz_UZ")).toBe("uz-Latn");
  expect(matchLocale("kk_KZ")).toBe("kk-Cyrl");
  expect(matchLocale("ar-SA")).toBe("ar");
  expect(matchLocale("fa_IR")).toBe("en");
  expect(isRtlLocale("ar")).toBe(true);
  expect(isRtlLocale("fa")).toBe(false);
  expect(isRtlLocale("en")).toBe(false);
  expect(textDirection("ar")).toBe("rtl");
  expect(textDirection("fa")).toBe("ltr");
  expect(textDirection("ru")).toBe("ltr");
  expect(resolveLocale("system", "C.UTF-8")).toBe("zh-Hans");
  expect(resolveLocale("system", undefined)).toBe("zh-Hans");
  expect(resolveLocale("system", undefined, "en")).toBe("en");
  expect(resolveLocale("en", "zh-CN")).toBe("en");
});

test("selects plural category keys and passes count as a parameter", () => {
  expect(pluralKey("turn.calls", "en", 1)).toBe("turn.calls.one");
  expect(pluralKey("turn.calls", "en", 3)).toBe("turn.calls.other");
  expect(pluralKey("turn.calls", "ru", 1)).toBe("turn.calls.one");
  expect(pluralKey("turn.calls", "ru", 2)).toBe("turn.calls.few");
  expect(pluralKey("turn.calls", "ru", 5)).toBe("turn.calls.many");
  expect(pluralKey("turn.calls", "uk", 2)).toBe("turn.calls.few");
  const i18n = createI18n({
    locale: "en",
    messages: {
      en: {
        "turn.calls": "{count} requests",
        "turn.calls.one": "{count} tool call",
        "turn.calls.other": "{count} tool calls",
      },
    },
  });
  expect(i18n.tp("turn.calls", 1)).toBe("1 tool call");
  expect(i18n.tp("turn.calls", 3)).toBe("3 tool calls");
  expect(i18n.t("turn.calls", { count: 1 })).toBe("1 tool call");
  expect(i18n.t("turn.calls", { count: 3 })).toBe("3 tool calls");

  const ru = createI18n({
    locale: "ru",
    messages: {
      ru: {
        "turn.calls": "{n} запросов",
        "turn.calls.one": "{n} запрос",
        "turn.calls.few": "{n} запроса",
        "turn.calls.many": "{n} запросов",
        "turn.calls.other": "{n} запроса",
      },
    },
  });
  expect(ru.t("turn.calls", { n: 1 })).toBe("1 запрос");
  expect(ru.t("turn.calls", { n: 2 })).toBe("2 запроса");
  expect(ru.t("turn.calls", { n: 5 })).toBe("5 запросов");
  expect(ru.t("turn.calls", { n: 1.5 })).toBe("1.5 запроса");
  expect(ru.tp("turn.calls", 2, { n: 2 })).toBe("2 запроса");
});
