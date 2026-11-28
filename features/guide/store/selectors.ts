import type { GuideStore } from "./types";

export const selectStatus = (s: GuideStore) => s.status;
export const selectRecord = (s: GuideStore) => s.record;
export const selectLocale = (s: GuideStore) => s.locale;
export const selectBlockCount = (s: GuideStore) => s.article?.blocks?.length ?? 0;
export const selectBlock = (index: number) => (s: GuideStore) => s.article?.blocks?.[index];
export const selectTitle = (s: GuideStore) => s.article?.title;
export const selectTldr = (s: GuideStore) => s.article?.tldr;
export const selectReadingMinutes = (s: GuideStore) => s.article?.readingMinutes;
export const selectPersonalization = (s: GuideStore) => s.article?.personalization;
export const selectSafety = (s: GuideStore) => s.article?.safety;
export const selectImage = (blockId: string) => (s: GuideStore) => s.images[blockId];
export const selectFeedback = (s: GuideStore) => s.record?.feedback;
export const selectHasFollowUp = (s: GuideStore) => s.followUp !== null;
export const selectFollowUpQuestion = (s: GuideStore) => s.followUp?.question;
export const selectFollowUpLocale = (s: GuideStore) => s.followUp?.locale;
export const selectFollowUpStatus = (s: GuideStore) => s.followUp?.status;
export const selectFollowUpBlockCount = (s: GuideStore) => s.followUp?.blocks.length ?? 0;
export const selectFollowUpBlock = (index: number) => (s: GuideStore) => s.followUp?.blocks[index];
export const selectImageFailed =(blockId: string) => (s: GuideStore) => s.imageErrors[blockId] === true;
/** The guide is being written but the model hasn't sent anything yet. */
export const selectWaitingForFirstChunk = (s: GuideStore) => s.status === "streaming" && s.job === "write" && s.article === null;
