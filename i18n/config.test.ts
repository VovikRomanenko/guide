import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, isLocale, toLocale } from "./config";

describe("isLocale", () => {
  it("knows only the UI locales", () => {
    expect(isLocale("uk")).toBe(true);
    expect(isLocale("pl")).toBe(false);
    expect(isLocale("UK")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});

describe("toLocale", () => {
  it("normalizes a language code from the model", () => {
    expect(toLocale("uk")).toBe("uk");
    expect(toLocale("UK")).toBe("uk");
    expect(toLocale(" de-DE ")).toBe("de");
    expect(toLocale("es-419")).toBe("es");
  });

  it("falls back to the default for unsupported or missing codes", () => {
    for (const code of ["pl", "", "x", null, undefined, 42]) expect(toLocale(code)).toBe(DEFAULT_LOCALE);
  });
});
