import { createTextStreamResponse } from "ai";
import { z } from "zod";
import { streamFollowUp } from "@/lib/ai/followUp";
import { ArticleRequestSchema, ArticleSchema, normalizePlan } from "@/lib/schemas";
import { MAX_QUESTION_LENGTH } from "@/lib/limits";
import { LOCALES } from "@/i18n/config";

// Short, but the strong model may still think before it writes.
export const maxDuration = 120;

const BodySchema = ArticleRequestSchema.extend({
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
