import type { Article, TranslatedFollowUp } from "@/lib/schemas";
import type { Locale } from "@/i18n/config";

export const TRANSLATE_SYSTEM = `You translate a finished guide into another language for the same person.

- Return the same guide: the same fields, the same blocks in the same order and number,
  the same numbers, units, names and facts. Do not add, drop, shorten or summarize anything.
- Translate every piece of text a reader sees: markdown, titles, steps, table cells,
  chart labels, captions, alt texts.
- Diagrams: translate only the labels; keep the mermaid syntax and node ids valid.
- Keep every "type" and enum value (tone, kind, level) exactly as it is.
- Keep image "prompt" fields unchanged — they are for the illustrator, not the reader.
- Write naturally, as if the guide had been written in this language; adapt idioms, not word by word.
- If the person's follow-up question and its answer are given, return them as "followUp":
  translate the question and the answer blocks by the same rules.`;

const languageName = (locale: Locale) => new Intl.DisplayNames(["en"], { type: "language" }).of(locale) ?? locale;

export function translatePrompt(article: Article, locale: Locale, followUp?: TranslatedFollowUp) {
  const parts = [`Translate into ${languageName(locale)} (${locale}).`, `The guide:\n${JSON.stringify(article)}`];
  if (followUp) parts.push(`The follow-up question asked under it, with its answer:\n${JSON.stringify(followUp)}`);
  return parts.join("\n\n");
}
