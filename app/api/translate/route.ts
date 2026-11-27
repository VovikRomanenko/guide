import { createTextStreamResponse } from "ai";
import { streamTranslation } from "@/lib/ai/translate";
import { ArticleSchema } from "@/lib/schemas";
import { isLocale } from "@/i18n/config";

export const maxDuration = 60;

export async function POST(req: Request) {
  const body = await req.json();
  const article = ArticleSchema.safeParse(body?.article);
  if (!article.success || !isLocale(body?.locale)) {
    return Response.json({ error: "Expected { article, locale }" }, { status: 400 });
  }
  return createTextStreamResponse({ stream: streamTranslation(article.data, body.locale) });
}
