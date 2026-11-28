import { describe, expect, it } from "vitest";
import type { Article } from "@/lib/schemas";
import type { FollowUpRequest } from "@/lib/types";
import { mockFollowUp } from "./followUp";

const article: Article = {
  title: "Tire",
  tldr: "Short.",
  readingMinutes: 3,
  personalization: [],
  safety: { level: "none", title: "", actions: [] },
  blocks: [],
};

const req = (request: string, question: string): FollowUpRequest => ({
  request, question, answers: [], blocks: ["prose", "callout", "image", "steps"], article, locale: "en",
});

describe("mockFollowUp", () => {
  it("a question about another known topic is off-topic, with no blocks", () => {
    expect(mockFollowUp(req("change a tire", "how does a mortgage work?"))).toEqual({ offTopic: true, blocks: [] });
  });

  it("a question on the same topic, or a generic one, is answered", () => {
    expect(mockFollowUp(req("change a tire", "what if the wheel is stuck?")).offTopic).toBe(false);
    const answer = mockFollowUp(req("change a tire", "and in winter?"));
    expect(answer.offTopic).toBe(false);
    expect(answer.blocks.length).toBeGreaterThan(0);
  });
});
