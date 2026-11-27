import { useEffect, useRef } from "react";
import { fetchImage } from "@/lib/api/image";
import { saveImage } from "@/lib/history/guides";
import { useGuide, useGuideActions } from "../store/GuideStoreProvider";
import { selectRecord } from "../store/selectors";
import { blockId } from "../blockId";

/**
 * Generates a picture for each image block as soon as that block has fully arrived —
 * in parallel with the rest of the text. Results go to the store and IndexedDB.
 */
export function useIllustrations() {
  const record = useGuide(selectRecord);
  const blocks = useGuide((s) => s.article?.blocks);
  const streaming = useGuide((s) => s.status === "streaming");
  const images = useGuide((s) => s.images);
  const attempt = useGuide((s) => s.attempt);
  const { imageReady, imageFailed } = useGuideActions();
  // Block ids already handled in this attempt (guards re-renders and React dev double-run).
  const handled = useRef({ attempt, ids: new Set<string>() });

  useEffect(() => {
    if (!record || !blocks) return;
    if (handled.current.attempt !== attempt) handled.current = { attempt, ids: new Set() };
    const { ids } = handled.current;

    blocks.forEach((block, i) => {
      if (block?.type !== "image") return;
      const id = blockId(i);
      const complete = i < blocks.length - 1 || !streaming;
      if (!complete || images[id] || ids.has(id)) return;
      ids.add(id);

      if (!block.prompt) return imageFailed(id);

      fetchImage(block.prompt, block.alt ?? "")
        .then((src) => {
          imageReady(id, src);
          return saveImage(record.id, id, src);
        })
        .catch(() => imageFailed(id));
    });
  }, [record, blocks, streaming, images, attempt, imageReady, imageFailed]);
}
