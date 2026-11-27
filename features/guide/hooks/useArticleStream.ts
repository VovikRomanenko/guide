import { clearImages } from "@/lib/history/guides";
import type { ArticleRequest } from "@/lib/types";
import { useGuideStream, type StartStream } from "./useGuideStream";

const start: StartStream = ({ record, attempt }) => {
  if (!record) return null;
  // Retry rewrites the article: pictures saved for the old blocks no longer belong to them.
  if (attempt > 0) void clearImages(record.id);
  return { request: record.request, answers: record.answers, blocks: record.blocks } satisfies ArticleRequest;
};

/** Writes the article (/api/article) when the record has none yet, and again on every retry. */
export function useArticleStream() {
  useGuideStream("write", "/api/article", start);
}
