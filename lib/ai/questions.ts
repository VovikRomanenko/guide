import "server-only";
import { generateText, Output } from "ai";
import { QuestionsSchema, type Questions } from "@/lib/schemas";
import { isMock } from "./config";
import { textModel } from "./registry";
import { mockQuestions } from "./mock/questions";
import { sleep } from "./mock/stream";
import { QUESTIONS_SYSTEM } from "./prompts/questions";

async function askModel(request: string): Promise<Questions> {
  const { output } = await generateText({
    model: textModel("questions"),
    system: QUESTIONS_SYSTEM,
    prompt: request,
    output: Output.object({ schema: QuestionsSchema }),
  });
  return output;
}

/** One retry; if the model still fails, the guide is written without questions. */
export async function generateQuestions(request: string): Promise<Questions> {
  if (isMock("questions")) {
    await sleep(900);
    return mockQuestions(request);
  }
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await askModel(request);
    } catch (err) {
      console.error("questions attempt failed", err);
    }
  }
  return { language: "", questions: [], blocks: [] };
}
