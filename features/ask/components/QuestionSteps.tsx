"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { Question } from "@/lib/schemas";
import type { Answer } from "@/lib/types";
import { useQuestionFlow } from "../hooks/useQuestionFlow";
import { AppHeader } from "@/components/ui/AppHeader";
import { QuestionCard } from "./QuestionCard";
import { StepProgress } from "./StepProgress";

const slide = {
  enter: (dir: number) => ({ x: dir * 48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir * -48, opacity: 0 }),
};

export function QuestionSteps({ questions, onDone, onExit }: { questions: Question[]; onDone: (a: Answer[]) => void; onExit: () => void }) {
  const flow = useQuestionFlow(questions, onDone);

  return (
    <>
      <AppHeader onBack={() => flow.back() || onExit()} language={null} />

      <div className="pt-4 sm:pt-8">
        <StepProgress index={flow.index} total={questions.length} />
      </div>

      <AnimatePresence mode="wait" custom={flow.direction} initial={false}>
        <m.div
          key={flow.index}
          custom={flow.direction}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="pt-4 sm:pt-8"
        >
          <QuestionCard question={flow.question} previous={flow.previous} onAnswer={flow.answer} onSkip={flow.skip} />
        </m.div>
      </AnimatePresence>
    </>
  );
}
