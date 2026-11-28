import { useEffect, useRef } from "react";
import { useObject } from "@ai-sdk/react";
import { ArticleSchema, type PartialArticle } from "@/lib/schemas";
import { saveArticle } from "@/lib/history/guides";
import { useGuide, useGuideActions, useGuideStoreApi } from "../store/GuideStoreProvider";
import type { GuideStore, StreamJob } from "../store/types";

/** Builds the request body when the stream starts; null = nothing to send. */
export type StartStream = (s: GuideStore) => object | null;

/**
 * Streams an article from `api` into the store while the store's job is `job`.
 * Starts once per attempt; the finished article is saved under the language on screen.
 * Leaving the page cancels the stream (here and on the server): nothing half-written is saved,
 * and coming back starts a fresh one — never two streams for the same guide.
 */
export function useGuideStream(job: StreamJob, api: string, start: StartStream) {
  const store = useGuideStoreApi();
  const active = useGuide((s) => s.job === job && s.status === "streaming");
  const attempt = useGuide((s) => s.attempt);
  const { streamStarted, streamUpdate, streamDone, streamFailed } = useGuideActions();
  const startedAttempt = useRef<number | null>(null);
  // The object of the previous stream stays in useObject until the new one begins — never show it.
  const stale = useRef<unknown>(null);

  const { object, submit, stop } = useObject({
    api,
    schema: ArticleSchema,
    // Not called for a stream cancelled by stop().
    onFinish: ({ object: article, error }) => {
      const { record, locale } = store.getState();
      if (!article || error || !record || !locale) return streamFailed();
      streamDone(article);
      void saveArticle(record.id, locale, article);
    },
    onError: () => streamFailed(),
  });

  // Start once per attempt (guards against re-renders).
  useEffect(() => {
    if (!active || startedAttempt.current === attempt) return;
    const body = start(store.getState());
    if (!body) return;
    startedAttempt.current = attempt;
    stale.current = object;
    streamStarted();
    submit(body);
  }, [active, attempt, object, start, store, submit, streamStarted]);

  // Leaving the page cancels the stream. Forgetting the started attempt lets a remount
  // (React dev double-run, Fast Refresh) start it again instead of waiting forever.
  useEffect(
    () => () => {
      stop();
      startedAttempt.current = null;
    },
    [stop],
  );

  // Mirror the growing object into the store.
  useEffect(() => {
    if (active && object && object !== stale.current) streamUpdate(object as PartialArticle);
  }, [active, object, streamUpdate]);
}
