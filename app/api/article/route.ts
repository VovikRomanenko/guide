import { createTextStreamResponse } from "ai";
import { streamArticle } from "@/lib/ai/article";
import { normalizePlan } from "@/lib/schemas";
import type { ArticleRequest } from "@/lib/types";

export const maxDuration = 60;

export async function POST(req: Request) {
  const body = (await req.json()) as ArticleRequest;
  if (!body.request?.trim()) return Response.json({ error: "Empty request" }, { status: 400 });

  const blocks = normalizePlan(body.blocks);
  return createTextStreamResponse({ stream: streamArticle({ ...body, blocks }) });
}
