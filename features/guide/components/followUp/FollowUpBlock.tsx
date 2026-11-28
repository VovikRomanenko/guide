"use client";

import { memo } from "react";
import * as m from "motion/react-m";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { useGuide } from "../../store/GuideStoreProvider";
import { selectFollowUpBlock, selectImage, selectImageFailed } from "../../store/selectors";
import { blockId } from "../../blockId";

/** One block of the answer — like BlockFrame, but reading the follow-up stream ("q" ids). */
export const FollowUpBlock = memo(function FollowUpBlock({ index }: { index: number }) {
  const id = blockId(index, "q");
  const block = useGuide(selectFollowUpBlock(index));
  const src = useGuide(selectImage(id));
  const failed = useGuide(selectImageFailed(id));
  const complete = useGuide((s) => index < (s.followUp?.blocks.length ?? 0) - 1 || s.followUp?.status !== "streaming");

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
