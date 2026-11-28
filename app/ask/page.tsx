import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { unstable_cache } from "next/cache";
import { generateQuestions, NO_QUESTIONS } from "@/lib/ai/questions";
import { MODELS } from "@/lib/ai/config";
import { MAX_REQUEST_LENGTH } from "@/lib/limits";
import { AskScreen } from "@/features/ask/components/AskScreen";

export const maxDuration = 30;

// A personal flow, not content: keep it out of search engines (and their crawlers off the paid model).
export const metadata: Metadata = { robots: { index: false, follow: false } };

/** After this the guide is written without questions rather than keeping the person waiting. */
const QUESTIONS_TIMEOUT_MS = 20_000;

/**
 * The same request (a refresh, several link previews of one shared link, a bot) costs one model call.
 * A failure is not cached — throwing keeps it out, and the next visit asks the model again.
 * The model is part of the key; `revalidate` bounds how long questions from an older prompt live on.
 */
const cachedQuestions = unstable_cache(
  async (request: string) => {
    const result = await generateQuestions(request, AbortSignal.timeout(QUESTIONS_TIMEOUT_MS));
    if (result === NO_QUESTIONS) throw new Error("questions failed");
    return result;
  },
  ["questions", MODELS.questions],
  { revalidate: 60 * 60 * 24 },
);

export default async function Page({ searchParams }: PageProps<"/ask">) {
  const { q } = await searchParams;
  const request = typeof q === "string" ? q.trim().slice(0, MAX_REQUEST_LENGTH) : "";
  if (!request) redirect("/");

  // Not awaited: the model starts now, on the server, while the page streams its loading state.
  // The client reads the result with `use()` — no hydration → fetch round trip.
  const questions = cachedQuestions(request).catch(() => NO_QUESTIONS);

  // key: a new request starts a fresh flow
  return <AskScreen key={request} request={request} questions={questions} />;
}
