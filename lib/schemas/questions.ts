import { z } from "zod";
import { BlockPlanSchema } from "./plan";

export const QuestionSchema = z.object({
  id: z.string().describe("short slug, e.g. 'car', 'location', 'level'"),
  text: z.string().describe("the question, short and friendly, in the user's language"),
  hint: z.string().optional().describe("one short line on why it matters"),
  options: z.array(z.string()).min(2).max(5).describe("2-5 tap-to-pick answers"),
  multi: z.boolean().describe("true if several options can apply at once"),
});

export const QuestionsSchema = z.object({
  language: z.string().describe("ISO 639-1 code of the request's language, e.g. 'en', 'uk'"),
  questions: z.array(QuestionSchema).max(4),
  blocks: BlockPlanSchema,
});

export type Question = z.infer<typeof QuestionSchema>;
export type Questions = z.infer<typeof QuestionsSchema>;
