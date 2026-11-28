"use client";

import { Suspense, use, useEffect, useEffectEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { normalizePlan, type Questions } from "@/lib/schemas";
import { preloadBlocks } from "@/components/blocks/preload";
import type { Answer } from "@/lib/types";
import { toLocale } from "@/i18n/config";
import { createGuide } from "@/lib/history/guides";
import { AppHeader } from "@/components/ui/AppHeader";
import { ContentLocale } from "@/components/ui/locale/ContentLocale";
import { QuestionSteps } from "./QuestionSteps";
import { QuestionsLoading } from "./QuestionsLoading";
import { SaveError } from "./SaveError";

type Props = { request: string; questions: Promise<Questions> };

export function AskScreen(props: Props) {
  const router = useRouter();
  const exit = () => router.push("/");

  return (
    <Shell>
      <Suspense fallback={<Waiting onExit={exit} />}>
        <AskFlow {...props} onExit={exit} />
      </Suspense>
    </Shell>
  );
}

/** Suspends until the server has the questions (the promise never rejects). */
function AskFlow({ request, questions, onExit }: Props & { onExit: () => void }) {
  const router = useRouter();
  const data = use(questions);
  const started = useRef(false);
  /** Answers whose save failed — kept for the retry. */
  const [failed, setFailed] = useState<Answer[] | null>(null);

  /**
   * Saves the guide and opens it; `replace` so Back doesn't return to finished questions.
   * `failed` isn't reset on a new try: on success we leave the page, on failure it is set again.
   */
  const write = (answers: Answer[]) => {
    if (started.current) return;
    started.current = true;
    // The server still normalizes the plan.
    createGuide({ request, locale: toLocale(data.language), answers, blocks: data.blocks })
      .then((id) => router.replace(`/guide/${id}`))
      .catch((err) => {
        console.error("saving the guide failed", err);
        started.current = false;
        setFailed(answers);
      });
  };
  // An Effect Event always sees the latest `write`, so the effect below depends only on `noQuestions`.
  const writeWithoutAnswers = useEffectEvent(() => write([]));

  // The plan is known now: heavy block code downloads while the person answers.
  useEffect(() => {
    preloadBlocks(normalizePlan(data.blocks));
  }, [data.blocks]);

  // Nothing to ask → go straight to writing.
  const noQuestions = data.questions.length === 0;
  useEffect(() => {
    if (noQuestions) writeWithoutAnswers();
  }, [noQuestions]);

  if (failed) {
    return (
      <>
        <AppHeader onBack={onExit} language={null} />
        <div className="pt-6 sm:pt-12">
          <SaveError onRetry={() => write(failed)} />
        </div>
      </>
    );
  }

  if (noQuestions) {
    return <Waiting onExit={onExit} />;
  }

  return (
    <ContentLocale locale={toLocale(data.language)}>
      <QuestionSteps questions={data.questions} onDone={write} onExit={onExit} />
    </ContentLocale>
  );
}

/** Header + skeleton: while the questions load, and while an empty set goes straight to writing. */
function Waiting({ onExit }: { onExit: () => void }) {
  return (
    <>
      <AppHeader onBack={onExit} language={null} />
      <div className="pt-6 sm:pt-12">
        <QuestionsLoading />
      </div>
    </>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[680px] flex-col px-4 pb-safe pt-[env(safe-area-inset-top)]">
      {children}
    </main>
  );
}
