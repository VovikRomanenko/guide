import { z } from "zod";
import { ArticleSchema } from "./article";
import { BLOCKS, BlockSchema, type BlockType } from "./blocks";
import { articleSchemaFor } from "./plan";

/** The follow-up question and its answer in another language: the same blocks, translated. */
export const TranslatedFollowUpSchema = z.object({
  question: z.string(),
  blocks: z.array(BlockSchema),
});

/** What /api/translate streams: the article, plus the follow-up when one was sent. */
export const TranslationSchema = ArticleSchema.extend({
  followUp: TranslatedFollowUpSchema.optional(),
});

/**
 * Limited to the block types in use (the grammar-size reason of articleSchemaFor).
 * followUp is required when asked for — never optional in the model's schema.
 */
export function translationSchemaFor(plan: BlockType[], withFollowUp: boolean) {
  const article = articleSchemaFor(plan);
  if (!withFollowUp) return article;
  return article.extend({
    followUp: z.object({ question: z.string(), blocks: z.array(z.union(plan.map((t) => BLOCKS[t]))) }),
  });
}

export type TranslatedFollowUp = z.infer<typeof TranslatedFollowUpSchema>;
export type Translation = z.infer<typeof TranslationSchema>;
