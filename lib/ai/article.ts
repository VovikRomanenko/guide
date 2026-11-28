import "server-only";
import { Output, streamText, toTextStream } from "ai";
import { articleSchemaFor } from "@/lib/schemas";
import type { ArticleRequest } from "@/lib/types";
import { isMock } from "./config";
import { textModel } from "./registry";
import { mockArticle } from "./mock/articles";
import { streamJsonSlowly } from "./mock/stream";
import { ARTICLE_SYSTEM, articlePrompt } from "./prompts/article";

/**
 * The article as a stream of JSON text — consumed by useObject on the client.
 * `signal`: the client went away → stop the model instead of paying for text nobody reads.
 */
export function streamArticle(req: ArticleRequest, signal?: AbortSignal): ReadableStream {
  if (isMock("article")) return streamJsonSlowly(mockArticle(req));

  const result = streamText({
    model: textModel("article"),
    system: ARTICLE_SYSTEM,
    prompt: articlePrompt(req),
    output: Output.object({ schema: articleSchemaFor(req.blocks) }),
    abortSignal: signal,
  });
  return toTextStream({ stream: result.stream });
}
