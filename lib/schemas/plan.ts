import { z } from "zod";
import { BLOCKS, BLOCK_TYPES, type BlockType } from "./blocks";
import { ArticleSchema } from "./article";

/**
 * Block plan: chosen together with the questions, so the article schema only
 * carries the blocks this guide needs. Strict structured output compiles the
 * schema into a grammar, and ~7+ block types in one union exceed its limit.
 */

/** Always available: text, tips, and a picture "wherever words are not enough". */
export const ALWAYS_BLOCKS: BlockType[] = ["prose", "callout", "image"];

/** The model picks at most this many on top of ALWAYS_BLOCKS (6 in total passes the limit). */
export const MAX_PLANNED = 3;

/** Used when there is no plan (the questions call failed). */
export const DEFAULT_PLAN: BlockType[] = ["steps", "table", "diagram"];

const PLANNABLE = BLOCK_TYPES.filter((t) => !ALWAYS_BLOCKS.includes(t)) as [BlockType, ...BlockType[]];

export const BlockPlanSchema = z
  .array(z.enum(PLANNABLE))
  .max(MAX_PLANNED)
  .describe(`the ${MAX_PLANNED} or fewer block types the guide will need, most useful first`);

/** Cleans a plan from any source (model, client, old record): known, unique, capped, plus ALWAYS_BLOCKS. */
export function normalizePlan(plan: unknown): BlockType[] {
  const picked = (Array.isArray(plan) ? plan : [])
    .filter((t): t is BlockType => PLANNABLE.includes(t))
    .filter((t, i, all) => all.indexOf(t) === i)
    .slice(0, MAX_PLANNED);
  return [...ALWAYS_BLOCKS, ...(picked.length ? picked : DEFAULT_PLAN)];
}

/** ArticleSchema whose blocks are limited to the plan. Validates against the full ArticleSchema too. */
export function articleSchemaFor(plan: BlockType[]) {
  return ArticleSchema.extend({
    blocks: z.array(z.union(plan.map((t) => BLOCKS[t]))),
  });
}
