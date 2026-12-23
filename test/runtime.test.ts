import { expect, test } from "bun:test";
import { createI18n, formatMessage, matchLocale, pluralKey, resolveLocale } from "../src/index";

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
  expect(resolveLocale("system", "C.UTF-8")).toBe("zh-Hans");
  expect(resolveLocale("system", undefined)).toBe("zh-Hans");
  expect(resolveLocale("system", undefined, "en")).toBe("en");
  expect(resolveLocale("en", "zh-CN")).toBe("en");
});

test("selects plural category keys and passes count as a parameter", () => {
  expect(pluralKey("turn.calls", "en", 1)).toBe("turn.calls.one");
  expect(pluralKey("turn.calls", "en", 3)).toBe("turn.calls.other");
  const i18n = createI18n({
    locale: "en",
    messages: {
      en: {
        "turn.calls.one": "{count} tool call",
        "turn.calls.other": "{count} tool calls",
      },
    },
  });
  expect(i18n.tp("turn.calls", 1)).toBe("1 tool call");
  expect(i18n.tp("turn.calls", 3)).toBe("3 tool calls");
});
