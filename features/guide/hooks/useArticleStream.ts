import { clearImages } from "@/lib/history/guides";
import type { ArticleRequest } from "@/lib/types";
import { useGuideStream, type StartStream } from "./useGuideStream";

const start: StartStream = ({ record }) => {
  if (!record) return null;
  // Every write is a new article: pictures saved for older blocks (a retry, or a stream abandoned
  // when the person left the page) no longer belong to them. A write only starts when there is no article.
  void clearImages(record.id);
  return { request: record.request, answers: record.answers, blocks: record.blocks } satisfies ArticleRequest;
};

/** Writes the article (/api/article) when the record has none yet, and again on every retry. */
export function useArticleStream() {
  useGuideStream("write", "/api/article", start);
}
