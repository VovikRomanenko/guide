import type { Article, Feedback, TranslatedFollowUp } from "@/lib/schemas";
import type { Locale } from "@/i18n/config";
import { db } from "./db";
import type { FollowUp, GuideRecord } from "./types";

/** How many guides we keep. Older ones are deleted automatically. */
export const HISTORY_LIMIT = 5;

type NewGuide = Pick<GuideRecord, "request" | "locale" | "answers" | "blocks">;

export async function createGuide(guide: NewGuide): Promise<string> {
  const record: GuideRecord = { ...guide, id: crypto.randomUUID(), articles: {}, images: {}, createdAt: Date.now() };
  await (await db()).put("guides", record);
  await prune();
  return record.id;
}

export async function getGuide(id: string) {
  return (await db()).get("guides", id);
}

/**
 * Newest first. Reads whole records (articles, images) — fine while prune() keeps at most
 * HISTORY_LIMIT of them; with a bigger history the list would need its own lightweight store.
 */
export async function listRecent(limit = HISTORY_LIMIT) {
  const all = await (await db()).getAllFromIndex("guides", "createdAt");
  return all.reverse().slice(0, limit);
}

/** Saves a finished article (original or translation) and makes it the language the guide opens in. */
export async function saveArticle(id: string, locale: Locale, article: Article) {
  await update(id, (g) => ({ ...g, locale, articles: { ...g.articles, [locale]: article } }));
}

/** Switched to a language that is already saved. */
export async function saveLocale(id: string, locale: Locale) {
  await update(id, (g) => ({ ...g, locale }));
}

export async function saveImage(id: string, blockId: string, src: string) {
  await update(id, (g) => ({ ...g, images: { ...g.images, [blockId]: src } }));
}

export async function saveFeedback(id: string, feedback: Feedback) {
  await update(id, (g) => ({ ...g, feedback }));
}

export async function saveFollowUp(id: string, followUp: FollowUp) {
  await update(id, (g) => ({ ...g, followUp }));
}

/** The follow-up translated together with the guide. */
export async function saveFollowUpTranslation(id: string, locale: Locale, translation: TranslatedFollowUp) {
  await update(id, (g) =>
    g.followUp ? { ...g, followUp: { ...g.followUp, translations: { ...g.followUp.translations, [locale]: translation } } } : g,
  );
}

/** Before a rewrite: pictures belong to the old blocks. */
export async function clearImages(id: string) {
  await update(id, (g) => ({ ...g, images: {} }));
}

/** Read-modify-write inside one transaction, so parallel image saves don't overwrite each other. */
async function update(id: string, change: (g: GuideRecord) => GuideRecord) {
  const tx = (await db()).transaction("guides", "readwrite");
  const current = await tx.store.get(id);
  if (current) await tx.store.put(change(current));
  await tx.done;
}

/** Deletes the oldest guides beyond HISTORY_LIMIT. */
async function prune() {
  const d = await db();
  const keys = await d.getAllKeysFromIndex("guides", "createdAt");
  const excess = keys.slice(0, Math.max(0, keys.length - HISTORY_LIMIT));
  await Promise.all(excess.map((k) => d.delete("guides", k)));
}
