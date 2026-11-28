import { useCallback } from "react";
import type { Feedback } from "@/lib/schemas";
import { saveFeedback } from "@/lib/history/guides";
import { useGuideActions, useGuideStoreApi } from "../store/GuideStoreProvider";

/**
 * The one place a rating is recorded: on screen at once, then on this device.
 * Analytics (Amplitude) plugs in here later — no backend involved.
 */
export function useSaveFeedback() {
  const store = useGuideStoreApi();
  const { feedbackGiven } = useGuideActions();

  return useCallback(
    (feedback: Feedback) => {
      const { record } = store.getState();
      if (!record) return;
      feedbackGiven(feedback);
      // A failed save loses only the local copy; the person already got their "thank you".
      saveFeedback(record.id, feedback).catch((err) => console.error("saving feedback failed", err));
    },
    [store, feedbackGiven],
  );
}
