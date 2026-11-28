import { useEffect, useRef } from "react";
import { useObject } from "@ai-sdk/react";
import { FollowUpAnswerSchema } from "@/lib/schemas";
import { saveFollowUp } from "@/lib/history/guides";
import type { FollowUpRequest } from "@/lib/types";
import { useGuide, useGuideActions, useGuideStoreApi } from "../store/GuideStoreProvider";
import type { GuideStore, PartialBlock } from "../store/types";

/** The guide as the person sees it, plus their question; null = nothing to send. */
function body({ record, followUp }: GuideStore): FollowUpRequest | null {
  const article = followUp && record?.articles[followUp.locale];
  if (!record || !followUp || !article) return null;
  const { request, answers, blocks } = record;
  return { request, answers, blocks, article, question: followUp.question, locale: followUp.locale };
}

/**
 * Streams the answer to the follow-up question (/api/follow-up) into the store, once per attempt.
 * The finished answer is saved; leaving the page cancels the stream and saves nothing.
 */
export function useFollowUpStream() {
  const store = useGuideStoreApi();
  const attempt = useGuide((s) => (s.followUp?.status === "streaming" ? s.followUp.attempt : null));
  const { followUpUpdate, followUpDone, followUpFailed, followUpOffTopic } = useGuideActions();
  const startedAttempt = useRef<number | null>(null);
  // The object of the previous attempt stays in useObject until the new one begins — never show it.
  const stale = useRef<unknown>(null);

  const { object, submit, stop } = useObject({
    api: "/api/follow-up",
    schema: FollowUpAnswerSchema,
    // Not called for a stream cancelled by stop().
    onFinish: ({ object: answer, error }) => {
      // A short off-topic answer may finish before the effect below sees its first chunk.
      if (answer?.offTopic) return followUpOffTopic();
      const { record, followUp } = store.getState();
      if (!answer?.blocks.length || error || !record || !followUp) return followUpFailed();
      const saved = { question: followUp.question, locale: followUp.locale, blocks: answer.blocks };
      followUpDone(saved);
      saveFollowUp(record.id, saved).catch((err) => console.error("saving the follow-up failed", err));
    },
    onError: () => followUpFailed(),
  });

  useEffect(() => {
    // Not streaming: forget the started attempt — a new question after an off-topic one starts at 1 again.
    if (attempt === null) {
      startedAttempt.current = null;
      return;
    }
    if (startedAttempt.current === attempt) return;
    const request = body(store.getState());
    if (!request) return;
    startedAttempt.current = attempt;
    stale.current = object;
    submit(request);
  }, [attempt, object, store, submit]);

  // Leaving the page cancels the stream; a remount (dev double-run, Fast Refresh) starts it again.
  useEffect(
    () => () => {
      stop();
      startedAttempt.current = null;
    },
    [stop],
  );

  useEffect(() => {
    if (attempt === null || !object || object === stale.current) return;
    // offTopic comes first in the answer: no need to wait for the rest — nothing more will be shown.
    if (object.offTopic) {
      stop();
      return followUpOffTopic();
    }
    if (object.blocks) followUpUpdate(object.blocks as PartialBlock[]);
  }, [attempt, object, stop, followUpUpdate, followUpOffTopic]);
}
