import "server-only";
import { generateText, Output } from "ai";
import { QuestionsSchema, type Questions } from "@/lib/schemas";
import { isMock } from "./config";
import { textModel } from "./registry";
import { mockQuestions } from "./mock/questions";
import { sleep } from "./mock/stream";
import { QUESTIONS_SYSTEM } from "./prompts/questions";

async function askModel(request: string, abortSignal?: AbortSignal): Promise<Questions> {
  const { output } = await generateText({
    model: textModel("questions"),
    system: QUESTIONS_SYSTEM,
    prompt: request,
    output: Output.object({ schema: QuestionsSchema }),
    abortSignal,
  });
  return output;
}

/** Returned when the model failed: the guide is written without questions. Compare by identity. */
export const NO_QUESTIONS: Questions = Object.freeze({ language: "", questions: [], blocks: [] });

/**
 * One retry; if the model still fails (or `signal` aborts), returns NO_QUESTIONS.
 * Never rejects.
 */
export async function generateQuestions(request: string, signal?: AbortSignal): Promise<Questions> {
  if (isMock("questions")) {
    await sleep(900);
    return mockQuestions(request);
  }
  for (let attempt = 0; attempt < 2 && !signal?.aborted; attempt++) {
    try {
      return await askModel(request, signal);
    } catch (err) {
      console.error("questions attempt failed", err);
    }
  }
  return NO_QUESTIONS;
}
