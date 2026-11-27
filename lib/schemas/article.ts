import { z } from "zod";
import { BlockSchema } from "./blocks";
import type { DeepPartial } from "../types";

export const SafetySchema = z.object({
  level: z.enum(["none", "caution", "stop"]),
  title: z.string(),
  actions: z.array(z.string()),
});

export const ArticleSchema = z.object({
  title: z.string(),
  tldr: z.string().describe("2 sentences: the answer, for this person"),
  readingMinutes: z.number(),
  personalization: z
    .array(z.string())
    .describe("2-4 short lines like 'You have a scissor jack — steps use it'"),
  safety: SafetySchema,
  blocks: z.array(BlockSchema),
});

export type Safety = z.infer<typeof SafetySchema>;
export type Article = z.infer<typeof ArticleSchema>;
/** Article while it streams: any field may still be missing. */
export type PartialArticle = DeepPartial<Article>;
