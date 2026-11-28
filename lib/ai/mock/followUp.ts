import type { FollowUpAnswer } from "@/lib/schemas";
import type { FollowUpRequest } from "@/lib/types";
import { detectTopic } from "./detect";

/**
 * A known canned topic that differs from the guide's (a mortgage question under the tire guide)
 * counts as off-topic — so that path can be tried without API keys too.
 */
function isOffTopic(request: string, question: string) {
  const asked = detectTopic(question);
  return asked !== "generic" && asked !== detectTopic(request);
}

/** A canned answer, so the flow can be tried without API keys. */
export function mockFollowUp({ request, question, blocks }: FollowUpRequest): FollowUpAnswer {
  if (isOffTopic(request, question)) return { offTopic: true, blocks: [] };

  return {
    offTopic: false,
    blocks: [
      {
        type: "prose",
        md: `Good question — **“${question}”**. The guide above covers the main path; here is the part it skipped.\n\nIn short: take it one step at a time, and check the result after each step before moving on.`,
      },
      ...(blocks.includes("steps")
        ? [
            {
              type: "steps" as const,
              title: "What to do",
              items: [
                { title: "Check where you are", detail: "Compare your situation with the guide above.", tip: null },
                { title: "Do the next small step", detail: "Only one change at a time, so you see what helped.", tip: null },
              ],
            },
          ]
        : []),
      { type: "callout", tone: "tip", title: "Still unsure?", text: "Write a new guide with this question as the request — it will go deeper." },
    ],
  };
}
