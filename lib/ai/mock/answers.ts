import type { Answer } from "@/lib/types";

/** Small helpers so mock articles can visibly react to answers. */
export const answerOf = (answers: Answer[], id: string) =>
  answers.find((a) => a.id === id)?.answer ?? "";

export const answered = (answers: Answer[], id: string, needle: string) =>
  answerOf(answers, id).toLowerCase().includes(needle.toLowerCase());
