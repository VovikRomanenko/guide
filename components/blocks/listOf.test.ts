import { describe, expect, it } from "vitest";
import { listOf } from "./listOf";

describe("listOf", () => {
  it("drops holes of a streaming array", () => {
    expect(listOf(["a", undefined, "b"])).toEqual(["a", "b"]);
  });

  it("treats a missing array as empty", () => {
    expect(listOf(undefined)).toEqual([]);
  });

  it("keeps falsy but present values", () => {
    expect(listOf(["", 0 as unknown as string])).toEqual(["", 0]);
  });
});
