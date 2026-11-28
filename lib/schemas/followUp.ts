import { z } from "zod";
import { BLOCKS, BlockSchema, type BlockType } from "./blocks";

/**
 * Comes FIRST in the answer, so it arrives before any block: an off-topic question
 * stops the stream at once and the person is offered a new guide instead.
 */
const OffTopic = z
  .boolean()
  .describe("true if the question is about a different subject than the guide — then blocks is empty");

/**
 * The answer to the follow-up question: blocks of the same kinds as the article,
 * so it renders with the same components and may bring its own diagram or steps.
 */
export const FollowUpAnswerSchema = z.object({
  offTopic: OffTopic,
  blocks: z.array(BlockSchema),
});

/** Limited to the guide's block plan — the same grammar-size reason as articleSchemaFor. */
export function followUpAnswerSchemaFor(plan: BlockType[]) {
  return z.object({
    offTopic: OffTopic,
    blocks: z.array(z.union(plan.map((t) => BLOCKS[t]))),
  });
}

export type FollowUpAnswer = z.infer<typeof FollowUpAnswerSchema>;
