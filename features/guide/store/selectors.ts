import type { Locale } from "@/i18n/config";
import type { GuideStore } from "./types";

export const selectStatus = (s: GuideStore) => s.status;
export const selectRecord = (s: GuideStore) => s.record;
export const selectLocale = (s: GuideStore) => s.locale;
/** This language is saved — switching to it needs no request. */
export const selectHasLocale = (locale: Locale) => (s: GuideStore) => s.record?.articles[locale] !== undefined;
export const selectBlockCount = (s: GuideStore) => s.article?.blocks?.length ?? 0;
export const selectBlock = (index: number) => (s: GuideStore) => s.article?.blocks?.[index];
export const selectTitle = (s: GuideStore) => s.article?.title;
export const selectTldr = (s: GuideStore) => s.article?.tldr;
export const selectReadingMinutes = (s: GuideStore) => s.article?.readingMinutes;
export const selectPersonalization = (s: GuideStore) => s.article?.personalization;
export const selectSafety = (s: GuideStore) => s.article?.safety;
export const selectImage = (blockId: string) => (s: GuideStore) => s.images[blockId];
export const selectImageFailed = (blockId: string) => (s: GuideStore) => s.imageErrors[blockId] === true;
