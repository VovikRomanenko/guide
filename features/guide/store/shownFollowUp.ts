import type { FollowUp, GuideRecord } from "@/lib/history/types";
import type { Locale } from "@/i18n/config";
import type { TranslatedFollowUp } from "@/lib/schemas";
import type { FollowUpState, GuideStore } from "./types";

/** The saved follow-up as shown in `locale`: its translation, or the original when there is none. */
export function followUpIn(saved: FollowUp, locale: Locale): FollowUpState {
  const translation = saved.translations?.[locale];
  const { question, blocks } = translation ?? saved;
  return { question, blocks, locale: translation ? locale : saved.locale, status: "done", attempt: 0 };
}

/** The saved follow-up with one more language. */
export function withTranslation(saved: FollowUp | undefined, locale: Locale, translation?: TranslatedFollowUp) {
  return saved && translation ? { ...saved, translations: { ...saved.translations, [locale]: translation } } : saved;
}

/** After a language change: an answered follow-up follows it. One that is streaming, failed or off topic stays as it is. */
export function shownFollowUp(s: GuideStore, record: GuideRecord | null, locale: Locale): Partial<GuideStore> {
  return s.followUp?.status === "done" && record?.followUp ? { followUp: followUpIn(record.followUp, locale) } : {};
}
