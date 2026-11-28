import type { StoreApi } from "zustand";
import type { GuideActions, GuideStore } from "./types";
import { keepFinished } from "./keepFinished";
import { withoutPrefix } from "./withoutPrefix";

/** A new answer is new blocks at the same "q" ids: pictures of an older (failed, abandoned) one don't belong. */
const freshPictures = (s: GuideStore) => ({ images: withoutPrefix(s.images, "q"), imageErrors: withoutPrefix(s.imageErrors, "q") });

type FollowUpActions = Pick<
  GuideActions,
  "ask" | "followUpUpdate" | "followUpDone" | "followUpFailed" | "followUpRetry" | "followUpOffTopic" | "followUpReset"
>;

/** The follow-up question's part of the store: separate from the article, so its stream can't disturb it. */
export const followUpActions = (set: StoreApi<GuideStore>["setState"]): FollowUpActions => ({
  ask: (question) =>
    set((s) =>
      // One question per guide, and only under a finished article.
      s.followUp || !s.locale || s.status !== "done"
        ? {}
        : { followUp: { question, locale: s.locale, blocks: [], status: "streaming", attempt: 1 }, ...freshPictures(s) },
    ),
  followUpUpdate: (blocks) =>
    set((s) => (s.followUp ? { followUp: { ...s.followUp, blocks: keepFinished(s.followUp.blocks, blocks) } } : {})),
  // Joins the record too, the same way a finished article does.
  followUpDone: (followUp) =>
    set((s) =>
      s.followUp
        ? {
            followUp: { ...s.followUp, ...followUp, status: "done" },
            record: s.record && { ...s.record, followUp },
          }
        : {},
    ),
  // Keep what already arrived on screen — the person can read it while retrying.
  followUpFailed: () => set((s) => (s.followUp ? { followUp: { ...s.followUp, status: "error" } } : {})),
  followUpRetry: () =>
    set((s) =>
      s.followUp?.status === "error"
        ? { followUp: { ...s.followUp, blocks: [], status: "streaming", attempt: s.followUp.attempt + 1 }, ...freshPictures(s) }
        : {},
    ),
  // Only from a running stream: the hook may report it twice (on the first chunk and on finish).
  followUpOffTopic: () =>
    set((s) => (s.followUp?.status === "streaming" ? { followUp: { ...s.followUp, blocks: [], status: "offTopic" } } : {})),
  // Never a saved answer: the guide's one question stays used once it's answered.
  followUpReset: () => set((s) => (s.followUp?.status === "offTopic" ? { followUp: null } : {})),
});
