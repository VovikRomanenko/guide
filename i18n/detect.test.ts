import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE } from "./config";
import { fromAcceptLanguage } from "./detect";

describe("fromAcceptLanguage", () => {
  it("takes the first supported language, in the browser's order", () => {
    expect(fromAcceptLanguage("uk-UA,uk;q=0.9,en;q=0.8")).toBe("uk");
    expect(fromAcceptLanguage("pl-PL,pl;q=0.9,de;q=0.8,en;q=0.7")).toBe("de");
  });

  it("falls back to the default", () => {
    expect(fromAcceptLanguage("pl,fr;q=0.5")).toBe(DEFAULT_LOCALE);
    expect(fromAcceptLanguage("")).toBe(DEFAULT_LOCALE);
    expect(fromAcceptLanguage(null)).toBe(DEFAULT_LOCALE);
  });
});
