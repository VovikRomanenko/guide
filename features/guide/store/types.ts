import type { Article, Feedback, PartialArticle } from "@/lib/schemas";
import type { GuideRecord } from "@/lib/history/types";
import type { Locale } from "@/i18n/config";

export type GuideStatus = "loading" | "notFound" | "streaming" | "done" | "error";

/** What the stream is doing: writing the article, or translating a finished one. */
export type StreamJob = "write" | "translate";

export type GuideState = {
  status: GuideStatus;
  /** Kept in sync with IndexedDB: holds every finished language. */
  record: GuideRecord | null;
  /** Language on screen (null until the record is loaded). */
  locale: Locale | null;
  /** Grows while streaming; complete once status is "done". */
  article: PartialArticle | null;
  job: StreamJob;
  /** The finished article being translated (only for job "translate"). */
  source: Article | null;
  images: Record<string, string>;
  /** Image blocks whose picture failed — shown as caption only. */
  imageErrors: Record<string, true>;
  /** Bumped on every new stream (retry, translation) so the stream hooks start again. */
  attempt: number;
};

export type GuideActions = {
  loaded: (record: GuideRecord) => void;
  notFound: () => void;
  /** A stream (re)starts: whatever partial article is on screen belongs to an older one. */
  streamStarted: () => void;
  streamUpdate: (article: PartialArticle) => void;
  streamDone: (article: Article) => void;
  streamFailed: () => void;
  retry: () => void;
  /** Shows a language that is already saved. */
  showLocale: (locale: Locale) => void;
  /** Translates the article on screen into a new language. */
  translate: (locale: Locale) => void;
  imageReady: (blockId: string, src: string) => void;
  imageFailed: (blockId: string) => void;
  feedbackGiven: (feedback: Feedback) => void;
};

export type GuideStore = GuideState & { actions: GuideActions };
