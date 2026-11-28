import { useEffect } from "react";
import { normalizePlan } from "@/lib/schemas";
import { preloadBlocks } from "@/components/blocks/preload";
import { useGuide } from "../store/GuideStoreProvider";

/** Once the record is loaded, fetches the code for the heavy blocks its plan includes (mermaid, recharts). */
export function usePreloadBlocks() {
  const plan = useGuide((s) => s.record?.blocks);

  useEffect(() => {
    // normalizePlan: the same plan the server uses (an empty one becomes the default plan).
    if (plan) preloadBlocks(normalizePlan(plan));
  }, [plan]);
}
