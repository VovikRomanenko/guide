import { describe, expect, it } from "vitest";
import { timeAgo } from "./timeAgo";

const NOW = Date.UTC(2026, 10, 28, 12, 0, 0);
const ago = (seconds: number) => NOW - seconds * 1000;

describe("timeAgo", () => {
  it("picks the largest fitting unit", () => {
    expect(timeAgo(ago(5 * 60), "en", NOW)).toBe("5 minutes ago");
    expect(timeAgo(ago(3 * 3600), "en", NOW)).toBe("3 hours ago");
    expect(timeAgo(ago(2 * 7 * 86_400), "en", NOW)).toBe("2 weeks ago");
  });

  it("says 'now' / 'yesterday' rather than '0 seconds' / '1 day ago'", () => {
    expect(timeAgo(ago(10), "en", NOW)).toBe("now");
    expect(timeAgo(ago(86_400), "en", NOW)).toBe("yesterday");
  });

  it("speaks the given UI language", () => {
    expect(timeAgo(ago(86_400), "uk", NOW)).toBe("учора");
    expect(timeAgo(ago(2 * 86_400), "de", NOW)).toBe("vorgestern");
  });
});
