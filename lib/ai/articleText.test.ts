import { describe, expect, it } from "vitest";
import type { Article } from "@/lib/schemas";
import { articleText } from "./articleText";

const article: Article = {
  title: "Change a flat tire",
  tldr: "Park safely, then swap the wheel.",
  readingMinutes: 4,
  personalization: [],
  safety: { level: "none", title: "", actions: [] },
  blocks: [
    { type: "prose", md: "## Before you start\nFind flat ground." },
    { type: "steps", title: "Swap it", items: [{ title: "Loosen nuts", detail: "Half a turn.", tip: null }] },
    { type: "table", caption: "Torque", columns: ["Car", "Nm"], rows: [["Sedan", "110"]] },
    { type: "diagram", title: "Order", mermaid: 'flowchart TD\nA["x"] --> B["y"]', caption: null },
    { type: "image", prompt: "a scissor jack under a sill, studio light", alt: "jack", caption: "Jack point" },
  ],
};

describe("articleText", () => {
  const text = articleText(article);

  it("keeps what the reader saw", () => {
    expect(text).toContain("# Change a flat tire");
    expect(text).toContain("Park safely, then swap the wheel.");
    expect(text).toContain("## Before you start");
    expect(text).toContain("1. Loosen nuts — Half a turn.");
    expect(text).toContain("Sedan | 110");
    expect(text).toContain("[diagram] Order");
    expect(text).toContain("[picture] Jack point");
  });

  it("drops what only the machines need", () => {
    expect(text).not.toContain("flowchart");
    expect(text).not.toContain("studio light");
    expect(text).not.toContain('"type"');
  });
});
