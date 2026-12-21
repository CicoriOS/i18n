import { expect, test } from "bun:test";
import { createI18n, formatMessage, pluralKey } from "../src/index";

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
