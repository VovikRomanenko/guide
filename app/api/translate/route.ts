import { createTextStreamResponse } from "ai";
import { streamTranslation } from "@/lib/ai/translate";
import { ArticleSchema, TranslatedFollowUpSchema } from "@/lib/schemas";
import { isLocale } from "@/i18n/config";

// A strong model with reasoning can take minutes for a long guide; a cut-off stream is a failed guide.
export const maxDuration = 300;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const article = ArticleSchema.safeParse(body?.article);
  const followUp = TranslatedFollowUpSchema.optional().safeParse(body?.followUp);
  if (!article.success || !followUp.success || !isLocale(body?.locale)) {
    return Response.json({ error: "Expected { article, locale, followUp? }" }, { status: 400 });
  }
  return createTextStreamResponse({
    stream: streamTranslation(article.data, body.locale, followUp.data, req.signal),
  });
}
