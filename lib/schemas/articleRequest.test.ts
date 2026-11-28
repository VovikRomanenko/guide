import { describe, expect, it } from "vitest";
import { MAX_REQUEST_LENGTH, MAX_SENT_ANSWER_LENGTH } from "@/lib/limits";
import { ArticleRequestSchema } from "./articleRequest";
import { MAX_QUESTIONS } from "./questions";

const answer = { id: "car", question: "Which car?", answer: "Sedan, SUV" };
const body = { request: "change a tire", answers: [answer], blocks: ["table"] };

describe("ArticleRequestSchema", () => {
  it("accepts a real request", () => {
    expect(ArticleRequestSchema.safeParse(body).success).toBe(true);
  });

  it("rejects a request longer than the input allows", () => {
    expect(ArticleRequestSchema.safeParse({ ...body, request: "x".repeat(MAX_REQUEST_LENGTH + 1) }).success).toBe(false);
  });

  it("rejects an empty request", () => {
    expect(ArticleRequestSchema.safeParse({ ...body, request: "   " }).success).toBe(false);
  });

  it("rejects a huge answer and too many answers", () => {
    const huge = { ...answer, answer: "x".repeat(MAX_SENT_ANSWER_LENGTH + 1) };
    expect(ArticleRequestSchema.safeParse({ ...body, answers: [huge] }).success).toBe(false);
    const many = Array.from({ length: MAX_QUESTIONS + 1 }, () => answer);
    expect(ArticleRequestSchema.safeParse({ ...body, answers: many }).success).toBe(false);
  });

  it("a multi-pick answer with free text still fits", () => {
    const multi = { ...answer, answer: [...Array(5).fill("a long option of about forty characters"), "y".repeat(200)].join(", ") };
    expect(ArticleRequestSchema.safeParse({ ...body, answers: [multi] }).success).toBe(true);
  });
});
