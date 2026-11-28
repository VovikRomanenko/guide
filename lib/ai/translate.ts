import "server-only";
import { Output, streamText, toTextStream } from "ai";
import { articleSchemaFor, normalizePlan, type Article } from "@/lib/schemas";
import type { Locale } from "@/i18n/config";
import { isMock } from "./config";
import { textModel } from "./registry";
import { streamJsonSlowly } from "./mock/stream";
import { TRANSLATE_SYSTEM, translatePrompt } from "./prompts/translate";

/**
 * The same article in another language, streamed like a new one.
 * Same blocks in the same order → the client reuses the pictures (they are keyed by block id).
 */
export function streamTranslation(article: Article, locale: Locale, signal?: AbortSignal): ReadableStream {
  // Mock: no translation, just replay the article so the flow can be tried without keys.
  if (isMock("article")) return streamJsonSlowly(article);

  // The schema only needs the block types this article already uses.
  const plan = normalizePlan(article.blocks.map((b) => b.type));

  const result = streamText({
    model: textModel("article"),
    system: TRANSLATE_SYSTEM,
    prompt: translatePrompt(article, locale),
    output: Output.object({ schema: articleSchemaFor(plan) }),
    abortSignal: signal,
  });
  return toTextStream({ stream: result.stream });
}
