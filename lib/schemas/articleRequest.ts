import { z } from "zod";
import { MAX_REQUEST_LENGTH, MAX_SENT_ANSWER_LENGTH, MAX_SENT_QUESTION_LENGTH } from "@/lib/limits";
import { MAX_QUESTIONS } from "./questions";

/**
 * Body of POST /api/article, checked on the server: anyone can call the route directly,
 * and every character of it goes into a paid prompt.
 */
export const ArticleRequestSchema = z.object({
  request: z.string().trim().min(1).max(MAX_REQUEST_LENGTH),
  answers: z
    .array(
      z.object({
        id: z.string().max(100),
        question: z.string().max(MAX_SENT_QUESTION_LENGTH),
        answer: z.string().max(MAX_SENT_ANSWER_LENGTH),
      }),
    )
    .max(MAX_QUESTIONS),
  /** Normalized by the route (normalizePlan), so any shape is accepted here. */
  blocks: z.unknown(),
});
