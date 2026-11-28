import { describe, expect, it } from "vitest";
import { toRows } from "./toRows";

describe("toRows", () => {
  it("merges series into one row per x, one key per series", () => {
    const rows = toRows([
      { name: "Interest", points: [{ x: "1", y: 10 }, { x: "2", y: 8 }] },
      { name: "Principal", points: [{ x: "1", y: 2 }, { x: "2", y: 4 }] },
    ]);
    expect(rows).toEqual([
      { x: "1", s0: 10, s1: 2 },
      { x: "2", s0: 8, s1: 4 },
    ]);
  });

  it("keeps x in order of first appearance and leaves gaps empty", () => {
    const rows = toRows([
      { name: "A", points: [{ x: "Jan", y: 1 }, { x: "Mar", y: 3 }] },
      { name: "B", points: [{ x: "Feb", y: 2 }, { x: "Jan", y: 5 }] },
    ]);
    expect(rows.map((r) => r.x)).toEqual(["Jan", "Mar", "Feb"]);
    expect(rows[1]).toEqual({ x: "Mar", s0: 3 });
  });

  it("handles no series", () => {
    expect(toRows([])).toEqual([]);
  });
});
