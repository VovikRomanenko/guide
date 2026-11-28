import type { FollowUpRequest } from "@/lib/types";
import { articleText } from "../articleText";
import { BLOCK_GUIDE } from "./blocks";

export const FOLLOW_UP_SYSTEM = `You are the friend who really knows this subject. You already wrote this person a guide
for their situation; they read it and have one more question. Answer it as a short addition placed under the guide.

- Answer exactly what they asked, for their situation (their answers below still apply).
- Build on the guide: don't repeat what it already says — refer to it ("in step 3…") and add what is missing.
- If the guide got something wrong for them, say so plainly and give the correction.
- Usually 1-3 short prose paragraphs (no "## " heading — the question is shown above the answer).
  Add one visual only where words are not enough; available kinds are only those in the schema:
${BLOCK_GUIDE}
- offTopic: decide it first. true when the question is about a different subject than the guide —
  it would need its own guide (e.g. a mortgage question under a guide on changing a tire). Then blocks is empty:
  the app offers them a new guide for it.
  false for anything that builds on the guide: a detail, a problem along the way, a related situation,
  "what if…", or a short question that only makes sense with the guide (e.g. "and in winter?"). When unsure → false.
- If they describe danger right now, start with a "danger" callout with what to do immediately.
- Optional text fields you don't need are null.`;

const languageName = (locale: string) => new Intl.DisplayNames(["en"], { type: "language" }).of(locale) ?? locale;

export function followUpPrompt({ request, answers, article, question, locale }: FollowUpRequest) {
  const lines = answers.map((a) => `- ${a.question} → ${a.answer}`).join("\n");
  return `Request: ${request}

Their answers:
${lines || "- (they skipped the questions)"}

The guide they read:
${articleText(article)}

Their question: ${question}

Answer in ${languageName(locale)} (${locale}).`;
}
