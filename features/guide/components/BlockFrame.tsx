"use client";

import { memo } from "react";
import * as m from "motion/react-m";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { useGuide } from "../store/GuideStoreProvider";
import { selectBlock, selectImage, selectImageFailed } from "../store/selectors";
import { blockId } from "../blockId";

/**
 * Wraps every block: entrance animation, store data the block needs (its picture).
 * Future per-block features (actions menu, Q&A thread) plug in here — blocks stay unaware of them.
 */
// memo: BlockList re-renders on every new block; a block re-renders only when its own store slice changes.
export const BlockFrame = memo(function BlockFrame({ index }: { index: number }) {
  const id = blockId(index);
  const block = useGuide(selectBlock(index));
  const src = useGuide(selectImage(id));
  const failed = useGuide(selectImageFailed(id));
  // A block is complete once a later block started, or the stream is over.
  const complete = useGuide((s) => index < (s.article?.blocks?.length ?? 0) - 1 || s.status !== "streaming");

  if (!block?.type) return null;

  return (
    <m.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      data-block={block.type}
    >
      <BlockRenderer id={id} block={block} complete={complete} image={{ src, failed }} />
    </m.section>
  );
});
