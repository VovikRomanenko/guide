import { createTextStreamResponse } from "ai";
import { streamArticle } from "@/lib/ai/article";
import { ArticleRequestSchema, normalizePlan } from "@/lib/schemas";

// A strong model with reasoning can take minutes for a long guide; a cut-off stream is a failed guide.
export const maxDuration = 300;

export async function POST(req: Request) {
  const body = ArticleRequestSchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Invalid article request" }, { status: 400 });

  const blocks = normalizePlan(body.data.blocks);
  return createTextStreamResponse({ stream: streamArticle({ ...body.data, blocks }, req.signal) });
}
