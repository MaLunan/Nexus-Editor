import { describe, expect, it, beforeEach, afterEach, vi } from "vitest";
import { resolveMessages, type MessageId } from "../src/renderer/i18n/messages";
import {
  resetLocaleRuntimeForTests,
  setUiLocale,
  subscribeLocale,
  t,
} from "../src/renderer/i18n/runtime";

describe("resolveMessages", () => {
  it("uses English for non-Chinese locales", () => {
    const d = resolveMessages("en-US");
    expect(d.toolbar_open).toBe("Open");
    expect(d.toolbar_open).toBe(resolveMessages("fr-FR").toolbar_open);
  });

  it("uses Simplified Chinese bundle for zh-CN", () => {
    const d = resolveMessages("zh-CN");
    expect(d.toolbar_open).toBe("打开");
  });

  it("uses Simplified Chinese bundle for any zh prefix", () => {
    expect(resolveMessages("zh-TW").toolbar_open).toBe("打开");
    expect(resolveMessages("zh-Hans-CN").toolbar_open).toBe("打开");
  });
});

describe("i18n runtime", () => {
  beforeEach(() => {
    resetLocaleRuntimeForTests();
  });

  afterEach(() => {
    resetLocaleRuntimeForTests();
  });

  it("interpolates placeholders in t()", () => {
    setUiLocale("en");
    expect(t("status_stats", { words: 3, lines: 10 })).toBe(" | 3 words, 10 lines");
    setUiLocale("zh-CN");
    expect(t("status_stats", { words: 3, lines: 10 })).toBe(" | 3 词，10 行");
  });

  it("returns key id when message is missing from table", () => {
    setUiLocale("en");
    const missing = "___missing_message_key___" as unknown as MessageId;
    expect(t(missing)).toBe("___missing_message_key___");
  });

  it("subscribeLocale notifies on setUiLocale and unsubscribe stops notifications", () => {
    const cb = vi.fn();
    const unsub = subscribeLocale(cb);
    setUiLocale("zh-CN");
    expect(cb).toHaveBeenCalledTimes(1);
    unsub();
    setUiLocale("en");
    expect(cb).toHaveBeenCalledTimes(1);
  });

  it("multiple subscribers both receive notifications", () => {
    const a = vi.fn();
    const b = vi.fn();
    const u1 = subscribeLocale(a);
    const u2 = subscribeLocale(b);
    setUiLocale("zh-CN");
    expect(a).toHaveBeenCalledTimes(1);
    expect(b).toHaveBeenCalledTimes(1);
    u1();
    setUiLocale("en");
    expect(a).toHaveBeenCalledTimes(1);
    expect(b).toHaveBeenCalledTimes(2);
    u2();
  });
});
