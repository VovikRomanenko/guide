import { useGuide } from "../store/GuideStoreProvider";
import { useBlockPictures } from "./useBlockPictures";

/** Pictures for the article's image blocks ("b" ids) and the follow-up answer's ("q" ids). */
export function useIllustrations() {
  useBlockPictures({
    prefix: "b",
    blocks: useGuide((s) => s.article?.blocks),
    streaming: useGuide((s) => s.status === "streaming"),
    attempt: useGuide((s) => s.attempt),
    // A translation keeps the article's blocks; a rewrite replaces them.
    sameBlocks: useGuide((s) => s.job === "translate"),
  });

  useBlockPictures({
    prefix: "q",
    blocks: useGuide((s) => s.followUp?.blocks),
    streaming: useGuide((s) => s.followUp?.status === "streaming"),
    attempt: useGuide((s) => s.followUp?.attempt ?? 0),
    // A retry writes a new answer.
    sameBlocks: false,
  });
}
