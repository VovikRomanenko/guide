import type { TranslateRequest } from "@/lib/types";
import { useGuideStream, type StartStream } from "./useGuideStream";

const start: StartStream = ({ source, locale }) =>
  source && locale ? ({ article: source, locale } satisfies TranslateRequest) : null;

/** Translates the finished article (/api/translate) into the language picked on the guide page. */
export function useTranslationStream() {
  useGuideStream("translate", "/api/translate", start);
}
