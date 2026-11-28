import type { Article, Feedback, PartialArticle, TranslatedFollowUp } from "@/lib/schemas";
import type { FollowUp, GuideRecord } from "@/lib/history/types";
import type { Locale } from "@/i18n/config";

export type GuideStatus = "loading" | "notFound" | "streaming" | "done" | "error";

/** What the stream is doing: writing the article, or translating a finished one. */
export type StreamJob = "write" | "translate";

/** A block while it streams: any field may still be missing. */
export type PartialBlock = NonNullable<PartialArticle["blocks"]>[number];

/** The one question under the guide. Lives apart from the article: its own stream and status. */
export type FollowUpState = Omit<FollowUp, "blocks" | "translations"> & {
  /** Grows while streaming; complete once status is "done". In the language on screen when it is translated. */
  blocks: PartialBlock[];
  /** "offTopic": the question needs its own guide — nothing is answered or saved. */
  status: "streaming" | "done" | "error" | "offTopic";
  /** Bumped on ask and on every retry so the stream hook starts again. */
  attempt: number;
};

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
  followUp: FollowUpState | null;
};

export type GuideActions = {
  loaded: (record: GuideRecord) => void;
  notFound: () => void;
  /** A stream (re)starts: whatever partial article is on screen belongs to an older one. */
  streamStarted: () => void;
  streamUpdate: (article: PartialArticle) => void;
  /** A translation brings the follow-up's translation too, when one was asked. */
  streamDone: (article: Article, followUp?: TranslatedFollowUp) => void;
  streamFailed: () => void;
  retry: () => void;
  /** Shows a language that is already saved. */
  showLocale: (locale: Locale) => void;
  /** Translates the article on screen into a new language. */
  translate: (locale: Locale) => void;
  imageReady: (blockId: string, src: string) => void;
  imageFailed: (blockId: string) => void;
  feedbackGiven: (feedback: Feedback) => void;
  /** Asks the one follow-up question; ignored once one is asked. Answered in the language on screen. */
  ask: (question: string) => void;
  followUpUpdate: (blocks: PartialBlock[]) => void;
  followUpDone: (followUp: FollowUp) => void;
  followUpFailed: () => void;
  followUpRetry: () => void;
  /** The model says the question is about something else. */
  followUpOffTopic: () => void;
  /** Back to "ask a question": an off-topic one doesn't use up the guide's one question. */
  followUpReset: () => void;
};

export type GuideStore = GuideState & { actions: GuideActions };
