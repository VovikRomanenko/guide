import type { TranslateRequest } from "@/lib/types";
import { useGuideStream, type StartStream } from "./useGuideStream";

/** The answered follow-up goes along, unless it is already in the target language. */
const start: StartStream = ({ source, locale, record }) => {
  if (!source || !locale) return null;
  const saved = record?.followUp;
  const followUp = saved && saved.locale !== locale ? { question: saved.question, blocks: saved.blocks } : undefined;
  return { article: source, locale, ...(followUp && { followUp }) } satisfies TranslateRequest;
};

/** Translates the finished article (/api/translate) — and the follow-up under it — into the language picked on the guide page. */
export function useTranslationStream() {
  useGuideStream("translate", "/api/translate", start);
}
