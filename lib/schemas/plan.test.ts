import { describe, expect, it } from "vitest";
import { ALWAYS_BLOCKS, DEFAULT_PLAN, MAX_PLANNED, articleSchemaFor, normalizePlan } from "./plan";

describe("normalizePlan", () => {
  it("puts the always-available blocks first, then the plan", () => {
    expect(normalizePlan(["table", "chart"])).toEqual([...ALWAYS_BLOCKS, "table", "chart"]);
  });

  it("drops unknown types, always-available types and duplicates", () => {
    expect(normalizePlan(["table", "nonsense", "prose", "table", 42, null])).toEqual([...ALWAYS_BLOCKS, "table"]);
  });

  it(`keeps at most ${MAX_PLANNED} planned types, most useful (first) wins`, () => {
    expect(normalizePlan(["table", "chart", "diagram", "steps", "compare"])).toEqual([
      ...ALWAYS_BLOCKS,
      "table",
      "chart",
      "diagram",
    ]);
  });

  it("falls back to the default plan when nothing usable is left", () => {
    for (const empty of [[], ["nonsense"], undefined, null, "table", { 0: "table" }]) {
      expect(normalizePlan(empty)).toEqual([...ALWAYS_BLOCKS, ...DEFAULT_PLAN]);
    }
  });
});

describe("articleSchemaFor", () => {
  const article = (blocks: unknown[]) => ({
    title: "T",
    tldr: "Short.",
    readingMinutes: 3,
    personalization: [],
    safety: { level: "none", title: "", actions: [] },
    blocks,
  });
  const table = { type: "table", caption: "C", columns: ["a"], rows: [["1"]] };
  const chart = { type: "chart", kind: "line", title: "T", xLabel: "x", yLabel: "y", series: [], note: null };

  it("accepts blocks from the plan", () => {
    expect(articleSchemaFor(normalizePlan(["table"])).safeParse(article([table])).success).toBe(true);
  });

  it("rejects a block type outside the plan", () => {
    expect(articleSchemaFor(normalizePlan(["table"])).safeParse(article([chart])).success).toBe(false);
  });
});
