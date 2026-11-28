import { describe, expect, it } from "vitest";
import { articlePrompt } from "./article";

describe("articlePrompt", () => {
  it("lists the person's answers under the request", () => {
    const prompt = articlePrompt({
      request: "change a tire",
      blocks: [],
      answers: [
        { id: "car", question: "What car is it?", answer: "Sedan" },
        { id: "tools", question: "What do you have?", answer: "Jack, Spare wheel" },
      ],
    });
    expect(prompt).toBe(
      "Request: change a tire\n\nTheir answers:\n- What car is it? → Sedan\n- What do you have? → Jack, Spare wheel",
    );
  });

  it("says when the questions were skipped", () => {
    expect(articlePrompt({ request: "x", blocks: [], answers: [] })).toContain("(they skipped the questions)");
  });
});
