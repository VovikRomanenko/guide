import type { Article, Block, BlockType, Feedback, TranslatedFollowUp } from "@/lib/schemas";
import type { Answer } from "@/lib/types";
import type { Locale } from "@/i18n/config";

/** The one question asked under the finished guide, with its answer. */
export type FollowUp = {
  question: string;
  /** Written in the language that was on screen. */
  locale: Locale;
  blocks: Block[];
  /** Translated together with the guide. A language saved before the question was asked has none → the original is shown. */
  translations?: Partial<Record<Locale, TranslatedFollowUp>>;
};

export type GuideRecord = {
  id: string;
  request: string;
  /** Language the guide was last read in; starts as the language of the request. */
  locale: Locale;
  answers: Answer[];
  /** Block plan from the questions step. */
  blocks: BlockType[];
  /** Finished articles by language: the original plus translations. Empty until the first one is written. */
  articles: Partial<Record<Locale, Article>>;
  /** Generated illustrations, by block id ("b3"). */
  images: Record<string, string>;
  /** One per guide, whatever language it was read in. Absent until given. */
  feedback?: Feedback;
  /** Saved once the answer is complete; absent until then. At most one per guide. */
  followUp?: FollowUp;
  createdAt: number;
};
