import "server-only";
import type { ImageModel, LanguageModel } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { MODELS, REASONING, type ModelRole, type ReasoningEffort } from "./config";

type Provider = {
  text: (model: string, reasoning: ReasoningEffort) => LanguageModel;
  image: (model: string) => ImageModel;
};

const openrouter = createOpenRouter({ apiKey: process.env.OPENROUTER_API_KEY });

/**
 * Providers usable as "<provider>:<model>" in config.ts. To add one, add an entry.
 */
const PROVIDERS: Record<string, Provider> = {
  openrouter: {
    // Non-strict schema: our 12-block union compiles into a grammar that is too large for some
    // backends ("compiled grammar is too large"). The result is still validated with Zod.
    text: (model, reasoning) =>
      openrouter.languageModel(model, {
        structuredOutputs: { strict: false },
        ...(reasoning !== "default" && { reasoning: { effort: reasoning } }),
      }),
    image: (model) => openrouter.imageModel(model),
  },
};

function resolve(role: ModelRole) {
  const ref = MODELS[role];
  const sep = ref.indexOf(":");
  const provider = PROVIDERS[ref.slice(0, sep)];
  if (!provider) throw new Error(`Unknown provider in "${ref}" (role: ${role})`);
  return { provider, model: ref.slice(sep + 1) };
}

export const textModel = (role: "questions" | "article") => {
  const { provider, model } = resolve(role);
  return provider.text(model, REASONING[role]);
};

export const imageModel = () => {
  const { provider, model } = resolve("image");
  return provider.image(model);
};
