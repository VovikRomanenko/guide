"use client";

import { useGuide } from "../store/GuideStoreProvider";
import { selectBlockCount } from "../store/selectors";
import { BlockFrame } from "./BlockFrame";

/** Re-renders only when a new block appears; each block subscribes to itself. */
export function BlockList() {
  const count = useGuide(selectBlockCount);

  return (
    <div className="flex flex-col gap-6">
      {Array.from({ length: count }, (_, i) => (
        <BlockFrame key={i} index={i} />
      ))}
    </div>
  );
}
