import type { Article, BlockType } from "@/lib/schemas";
import type { Answer } from "@/lib/types";
import type { Locale } from "@/i18n/config";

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
  createdAt: number;
};
