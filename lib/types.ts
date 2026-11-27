import type { Article, BlockType } from "./schemas";
import type { Locale } from "@/i18n/config";

export type DeepPartial<T> = T extends (infer U)[]
  ? (DeepPartial<U> | undefined)[]
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

export type Answer = { id: string; question: string; answer: string };

/** Body of POST /api/article. */
export type ArticleRequest = {
  request: string;
  answers: Answer[];
  /** Block plan from the questions step; normalized on the server. */
  blocks: BlockType[];
};

/** Body of POST /api/translate. */
export type TranslateRequest = {
  article: Article;
  locale: Locale;
};
