import type { Article } from "@/lib/schemas";
import type { ArticleRequest } from "@/lib/types";
import { detectTopic } from "../detect";
import { tireArticle } from "./tire";
import { mortgageArticle } from "./mortgage";
import { genericArticle } from "./generic";

export function mockArticle({ request, answers }: ArticleRequest): Article {
  switch (detectTopic(request)) {
    case "tire":
      return tireArticle(answers);
    case "mortgage":
      return mortgageArticle(answers);
    default:
      return genericArticle(request, answers);
  }
}
