"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Answer } from "@/lib/types";
import { toLocale } from "@/i18n/config";
import { createGuide } from "@/lib/history/guides";
import { useQuestions } from "@/hooks/useQuestions";
import { AppHeader } from "@/components/ui/AppHeader";
import { ContentLocale } from "@/components/ui/locale/ContentLocale";
import { QuestionSteps } from "./QuestionSteps";
import { QuestionsLoading } from "./QuestionsLoading";
import { QuestionsError } from "./QuestionsError";

export function AskScreen({ request }: { request: string }) {
  const router = useRouter();
  const { state, retry } = useQuestions(request);
  const started = useRef(false);

  const exit = () => router.push("/");

  /** Saves the guide and opens it; `replace` so Back doesn't return to finished questions. */
  const write = async (answers: Answer[]) => {
    if (started.current) return;
    started.current = true;
    // Only reachable once questions are loaded; the server still normalizes the plan.
    const data = state.status === "ready" ? state.data : null;
    const id = await createGuide({ request, locale: toLocale(data?.language), answers, blocks: data?.blocks ?? [] });
    router.replace(`/guide/${id}`);
  };

  // Nothing to ask → go straight to writing.
  const noQuestions = state.status === "ready" && state.data.questions.length === 0;
  useEffect(() => {
    if (noQuestions) void write([]);
  });

  if (state.status === "ready" && !noQuestions) {
    return (
      <Shell>
        <ContentLocale locale={toLocale(state.data.language)}>
          <QuestionSteps questions={state.data.questions} onDone={write} onExit={exit} />
        </ContentLocale>
      </Shell>
    );
  }

  return (
    <Shell>
      <AppHeader onBack={exit} />
      <div className="pt-6 sm:pt-12">
        {state.status === "error" ? <QuestionsError onRetry={retry} /> : <QuestionsLoading />}
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[680px] flex-col px-4 pb-safe pt-[env(safe-area-inset-top)]">
      {children}
    </main>
  );
}
