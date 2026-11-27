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
 */
export function useGuideStream(job: StreamJob, api: string, start: StartStream) {
  const store = useGuideStoreApi();
  const active = useGuide((s) => s.job === job && s.status === "streaming");
  const attempt = useGuide((s) => s.attempt);
  const { streamUpdate, streamDone, streamFailed } = useGuideActions();
  const startedAttempt = useRef<number | null>(null);
  // The object of the previous stream stays in useObject until the new one begins — never show it.
  const stale = useRef<unknown>(null);

  const { object, submit } = useObject({
    api,
    schema: ArticleSchema,
    onFinish: ({ object: article, error }) => {
      const { record, locale } = store.getState();
      if (!article || error || !record || !locale) return streamFailed();
      streamDone(article);
      // Saved even if the person already left the page — the guide is ready when they come back.
      void saveArticle(record.id, locale, article);
    },
    onError: () => streamFailed(),
  });

  // Start once per attempt (guards against React dev double-run).
  useEffect(() => {
    if (!active || startedAttempt.current === attempt) return;
    const body = start(store.getState());
    if (!body) return;
    startedAttempt.current = attempt;
    stale.current = object;
    submit(body);
  }, [active, attempt, object, start, store, submit]);

  // Mirror the growing object into the store.
  useEffect(() => {
    if (active && object && object !== stale.current) streamUpdate(object as PartialArticle);
  }, [active, object, streamUpdate]);
}
