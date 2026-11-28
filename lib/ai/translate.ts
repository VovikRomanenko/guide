import "server-only";
import { Output, streamText, toTextStream } from "ai";
import { normalizePlan, translationSchemaFor, type Article, type TranslatedFollowUp } from "@/lib/schemas";
import type { Locale } from "@/i18n/config";
import { isMock } from "./config";
import { textModel } from "./registry";
import { streamJsonSlowly } from "./mock/stream";
import { TRANSLATE_SYSTEM, translatePrompt } from "./prompts/translate";

/**
 * The same article in another language, streamed like a new one — with the follow-up question
 * and its answer when there is one. Same blocks in the same order → the client reuses the pictures
 * (they are keyed by block id).
 */
export function streamTranslation(
  article: Article,
  locale: Locale,
  followUp: TranslatedFollowUp | undefined,
  signal?: AbortSignal,
): ReadableStream {
  // Mock: no translation, just replay the input so the flow can be tried without keys.
  if (isMock("article")) return streamJsonSlowly(followUp ? { ...article, followUp } : article);

  // The schema only needs the block types this guide already uses.
  const plan = normalizePlan([...article.blocks, ...(followUp?.blocks ?? [])].map((b) => b.type));

  const result = streamText({
    model: textModel("article"),
    system: TRANSLATE_SYSTEM,
    prompt: translatePrompt(article, locale, followUp),
    output: Output.object({ schema: translationSchemaFor(plan, !!followUp) }),
    abortSignal: signal,
  });
  return toTextStream({ stream: result.stream });
}
