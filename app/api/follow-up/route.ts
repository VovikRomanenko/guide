import { createTextStreamResponse } from "ai";
import { z } from "zod";
import { streamFollowUp } from "@/lib/ai/followUp";
import { ArticleSchema, normalizePlan } from "@/lib/schemas";
import { MAX_ANSWER_LENGTH, MAX_QUESTION_LENGTH, MAX_REQUEST_LENGTH } from "@/lib/limits";
import { LOCALES } from "@/i18n/config";

// Short, but the strong model may still think before it writes.
export const maxDuration = 120;

const BodySchema = z.object({
  request: z.string().trim().min(1).max(MAX_REQUEST_LENGTH),
  answers: z.array(z.object({ id: z.string(), question: z.string(), answer: z.string().max(MAX_ANSWER_LENGTH) })),
  blocks: z.unknown(),
  article: ArticleSchema,
  question: z.string().trim().min(1).max(MAX_QUESTION_LENGTH),
  locale: z.enum(LOCALES),
});

export async function POST(req: Request) {
  const body = BodySchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Invalid follow-up request" }, { status: 400 });

  const blocks = normalizePlan(body.data.blocks);
  return createTextStreamResponse({ stream: streamFollowUp({ ...body.data, blocks }, req.signal) });
}
