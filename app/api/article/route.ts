import { createTextStreamResponse } from "ai";
import { streamArticle } from "@/lib/ai/article";
import { normalizePlan } from "@/lib/schemas";
import type { ArticleRequest } from "@/lib/types";

// A strong model with reasoning can take minutes for a long guide; a cut-off stream is a failed guide.
export const maxDuration = 300;

export async function POST(req: Request) {
  const body = (await req.json()) as ArticleRequest;
  if (!body.request?.trim()) return Response.json({ error: "Empty request" }, { status: 400 });

  const blocks = normalizePlan(body.blocks);
  return createTextStreamResponse({ stream: streamArticle({ ...body, blocks }, req.signal) });
}
