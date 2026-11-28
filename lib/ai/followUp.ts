import "server-only";
import { Output, streamText, toTextStream } from "ai";
import { followUpAnswerSchemaFor } from "@/lib/schemas";
import type { FollowUpRequest } from "@/lib/types";
import { isMock } from "./config";
import { textModel } from "./registry";
import { mockFollowUp } from "./mock/followUp";
import { streamJsonSlowly } from "./mock/stream";
import { FOLLOW_UP_SYSTEM, followUpPrompt } from "./prompts/followUp";

/**
 * The answer to the one follow-up question, streamed as `{ blocks }` JSON text (useObject on the client).
 * The article model writes it: it should know the subject as well as the guide did.
 */
export function streamFollowUp(req: FollowUpRequest, signal?: AbortSignal): ReadableStream {
  if (isMock("article")) return streamJsonSlowly(mockFollowUp(req));

  const result = streamText({
    model: textModel("article"),
    system: FOLLOW_UP_SYSTEM,
    prompt: followUpPrompt(req),
    output: Output.object({ schema: followUpAnswerSchemaFor(req.blocks) }),
    abortSignal: signal,
  });
  return toTextStream({ stream: result.stream });
}
