import { ArticleTitle } from "./ArticleTitle";
import { SafetyCard } from "./SafetyCard";
import { Tldr } from "./Tldr";
import { WrittenForYou } from "./WrittenForYou";

/**
 * Order follows what the person needs first:
 * title → "stop, do this now" (only when in danger) → the answer → how it fits them → softer cautions.
 */
export function ArticleHeader() {
  return (
    <header className="flex flex-col gap-6">
      <ArticleTitle />
      <SafetyCard level="stop" />
      <Tldr />
      <WrittenForYou />
      <SafetyCard level="caution" />
    </header>
  );
}
