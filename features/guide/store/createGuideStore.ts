import { createStore } from "zustand/vanilla";
import type { Article } from "@/lib/schemas";
import type { GuideState, GuideStore } from "./types";
import { keepFinished } from "./keepFinished";
import { followUpActions } from "./followUpActions";
import { followUpIn, shownFollowUp, withTranslation } from "./shownFollowUp";

const initial: GuideState = {
  status: "loading",
  record: null,
  locale: null,
  article: null,
  job: "write",
  source: null,
  images: {},
  imageErrors: {},
  attempt: 0,
  followUp: null,
};

/** One store per open guide. All state changes of the screen go through these actions. */
export const createGuideStore = () =>
  createStore<GuideStore>()((set) => ({
    ...initial,
    actions: {
      loaded: (record) => {
        const article = record.articles[record.locale];
        // No article yet → any saved pictures belong to an abandoned, half-written one (the person left
        // mid-stream). The new article has different blocks at the same ids, so they are not shown.
        if (!article) return set({ record, locale: record.locale, images: {}, article: null, status: "streaming" });
        const followUp = record.followUp ? followUpIn(record.followUp, record.locale) : null;
        set({ record, locale: record.locale, images: record.images, article, status: "done", followUp });
      },
      notFound: () => set({ status: "notFound" }),
      streamStarted: () => set({ article: null }),
      streamUpdate: (next) =>
        set((s) => ({
          article: next.blocks ? { ...next, blocks: keepFinished(s.article?.blocks, next.blocks) } : next,
        })),
      // The finished language joins the record (with the follow-up's translation), so switching back to it needs no request.
      streamDone: (article, followUp) =>
        set((s) => {
          if (!s.record || !s.locale) return { article, status: "done" };
          const record = {
            ...s.record,
            locale: s.locale,
            articles: { ...s.record.articles, [s.locale]: article },
            followUp: withTranslation(s.record.followUp, s.locale, followUp),
          };
          return { article, status: "done", record, ...shownFollowUp(s, record, s.locale) };
        }),
      // Keep what already arrived on screen — the person can read it while retrying.
      streamFailed: () => set({ status: "error" }),
      retry: () =>
        set((s) =>
          s.job === "translate"
            ? // Same blocks again → the pictures still fit.
              { status: "streaming", article: null, attempt: s.attempt + 1 }
            : // A new article = new blocks at the same ids, so old pictures no longer belong to them.
              { status: "streaming", article: null, images: {}, imageErrors: {}, attempt: s.attempt + 1 },
        ),
      showLocale: (locale) =>
        set((s) => {
          const article = s.record?.articles[locale];
          return article ? { locale, article, status: "done", ...shownFollowUp(s, s.record, locale) } : {};
        }),
      // From a saved article (the one on screen if it is saved): the translation keeps its blocks, so pictures are reused.
      translate: (locale) =>
        set((s) => {
          const saved = s.record?.articles ?? {};
          const source: Article | undefined = (s.locale && saved[s.locale]) || Object.values(saved)[0];
          if (!source || s.status === "streaming") return {};
          return { job: "translate", source, locale, article: null, status: "streaming", attempt: s.attempt + 1 };
        }),
      imageReady: (blockId, src) => set((s) => ({ images: { ...s.images, [blockId]: src } })),
      imageFailed: (blockId) => set((s) => ({ imageErrors: { ...s.imageErrors, [blockId]: true } })),
      feedbackGiven: (feedback) => set((s) => (s.record ? { record: { ...s.record, feedback } } : {})),
      ...followUpActions(set),
    },
  }));

export type GuideStoreApi = ReturnType<typeof createGuideStore>;
