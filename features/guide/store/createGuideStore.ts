import { createStore } from "zustand/vanilla";
import type { Article } from "@/lib/schemas";
import type { GuideState, GuideStore } from "./types";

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
};

/** One store per open guide. All state changes of the screen go through these actions. */
export const createGuideStore = () =>
  createStore<GuideStore>()((set) => ({
    ...initial,
    actions: {
      loaded: (record) => {
        const article = record.articles[record.locale];
        set({ record, locale: record.locale, images: record.images, article: article ?? null, status: article ? "done" : "streaming" });
      },
      notFound: () => set({ status: "notFound" }),
      streamUpdate: (article) => set({ article }),
      // The finished language joins the record, so switching back to it needs no request.
      streamDone: (article) =>
        set((s) => ({
          article,
          status: "done",
          record: s.record && s.locale ? { ...s.record, locale: s.locale, articles: { ...s.record.articles, [s.locale]: article } } : s.record,
        })),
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
          return article ? { locale, article, status: "done" } : {};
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
    },
  }));

export type GuideStoreApi = ReturnType<typeof createGuideStore>;
