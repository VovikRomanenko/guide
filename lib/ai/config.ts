/**
 * The ONE place where models are chosen.
 *
 * Each role is "provider:model-id" (e.g. "openrouter:anthropic/claude-sonnet-5.5")
 * or "mock" to run without API keys.
 * Override with env vars — no code changes needed.
 */
export const MODELS = {
  /** Clarifying questions: should be fast. */
  questions: process.env.AI_QUESTIONS_MODEL ?? "mock",
  /** The article itself: the strongest text model. */
  article: process.env.AI_ARTICLE_MODEL ?? "mock",
  /** Illustrations inside the article. */
  image: process.env.AI_IMAGE_MODEL ?? "mock",
} as const;

export type ModelRole = keyof typeof MODELS;

export const isMock = (role: ModelRole) => MODELS[role] === "mock";

/**
 * How much the text model "thinks" before it starts writing.
 * "default" = whatever the model does by itself (nothing is sent).
 * Less thinking → the first text appears sooner (Haiku 5.5: ~8.6 s by default, ~1.5 s with "low").
 */
const EFFORTS = ["default", "none", "minimal", "low", "medium", "high", "xhigh"] as const;
export type ReasoningEffort = (typeof EFFORTS)[number];

const effort = (value: string | undefined): ReasoningEffort =>
  EFFORTS.find((e) => e === value) ?? "default";

export const REASONING: Record<"questions" | "article", ReasoningEffort> = {
  questions: effort(process.env.AI_QUESTIONS_REASONING),
  article: effort(process.env.AI_ARTICLE_REASONING),
};
