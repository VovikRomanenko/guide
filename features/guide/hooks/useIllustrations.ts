import { useEffect, useRef } from "react";
import { fetchImage } from "@/lib/api/image";
import { saveImage } from "@/lib/history/guides";
import { useGuide, useGuideActions } from "../store/GuideStoreProvider";
import { selectRecord } from "../store/selectors";
import { blockId } from "../blockId";

/** Pictures requested for one article: which blocks are handled, and a switch to cancel them all. */
type Run = { attempt: number; ids: Set<string>; controller: AbortController };

const newRun = (attempt: number): Run => ({ attempt, ids: new Set(), controller: new AbortController() });

/**
 * Generates a picture for each image block as soon as that block has fully arrived —
 * in parallel with the rest of the text. Results go to the store and IndexedDB.
 * Pictures still on their way are cancelled when the page closes or the article is rewritten,
 * so a late one never lands under a block of another article.
 */
export function useIllustrations() {
  const record = useGuide(selectRecord);
  const blocks = useGuide((s) => s.article?.blocks);
  const streaming = useGuide((s) => s.status === "streaming");
  const images = useGuide((s) => s.images);
  const attempt = useGuide((s) => s.attempt);
  const job = useGuide((s) => s.job);
  const { imageReady, imageFailed } = useGuideActions();
  const run = useRef<Run | null>(null);

  // Leaving the page cancels pending pictures (a remount starts a fresh run).
  useEffect(
    () => () => {
      run.current?.controller.abort();
      run.current = null;
    },
    [],
  );

  useEffect(() => {
    if (!record || !blocks) return;
    if (!run.current) run.current = newRun(attempt);
    else if (run.current.attempt !== attempt) {
      if (job === "write") {
        // A rewrite: new blocks at the same ids — pictures for the old ones are useless.
        run.current.controller.abort();
        run.current = newRun(attempt);
      } else {
        // A translation keeps the blocks: pictures on their way still fit, nothing is requested twice.
        run.current.attempt = attempt;
      }
    }
    const { ids, controller } = run.current;
    const { signal } = controller;

    blocks.forEach((block, i) => {
      if (block?.type !== "image") return;
      const id = blockId(i);
      const complete = i < blocks.length - 1 || !streaming;
      if (!complete || images[id] || ids.has(id)) return;
      ids.add(id);

      if (!block.prompt) return imageFailed(id);

      fetchImage(block.prompt, block.alt ?? "", signal)
        .then((src) => {
          if (signal.aborted) return;
          imageReady(id, src);
          return saveImage(record.id, id, src);
        })
        .catch(() => {
          if (!signal.aborted) imageFailed(id);
        });
    });
  }, [record, blocks, streaming, images, attempt, job, imageReady, imageFailed]);
}
