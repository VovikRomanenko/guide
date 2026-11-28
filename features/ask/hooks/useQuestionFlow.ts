import { useState } from "react";
import type { Question } from "@/lib/schemas";
import type { Answer } from "@/lib/types";

/**
 * Walks through questions one at a time.
 * `direction` tells the UI which way to slide (1 = forward, -1 = back).
 */
export function useQuestionFlow(questions: Question[], onDone: (answers: Answer[]) => void) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const finish = (all: Record<string, string>) =>
    onDone(
      questions
        .filter((q) => all[q.id])
        .map((q) => ({ id: q.id, question: q.text, answer: all[q.id] })),
    );

  const go = (all: Record<string, string>) => {
    setDirection(1);
    if (index + 1 >= questions.length) finish(all);
    else setIndex(index + 1);
  };

  const answer = (value: string) => {
    const next = { ...answers, [questions[index].id]: value };
    setAnswers(next);
    go(next);
  };

  const skip = () => {
    const next = { ...answers };
    delete next[questions[index].id];
    setAnswers(next);
    go(next);
  };

  /** Returns false when already on the first question (caller leaves the screen). */
  const back = () => {
    if (index === 0) return false;
    setDirection(-1);
    setIndex(index - 1);
    return true;
  };

  return {
    index,
    direction,
    question: questions[index],
    previous: answers[questions[index]?.id],
    answer,
    skip,
    back,
  };
}
