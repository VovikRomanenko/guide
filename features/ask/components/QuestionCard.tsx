"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useIsPresent } from "motion/react";
import type { Question } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { OptionButton } from "./OptionButton";
import { OtherInput } from "./OtherInput";

const SEP = ", ";

/** Splits a previous answer back into picked options + free text. */
export function restore(q: Question, previous?: string) {
  const parts = previous ? previous.split(SEP) : [];
  return {
    picked: parts.filter((p) => q.options.includes(p)),
    other: parts.filter((p) => !q.options.includes(p)).join(SEP),
  };
}

export function QuestionCard({
  question,
  previous,
  onAnswer,
  onSkip,
}: {
  question: Question;
  previous?: string;
  onAnswer: (a: string) => void;
  onSkip: () => void;
}) {
  const t = useTranslations("ask");
  // Only the starting state comes from the previous answer — computed once per card.
  const [init] = useState(() => restore(question, previous));
  const [picked, setPicked] = useState<string[]>(init.picked);
  const advance = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The card stays mounted during its exit animation (Back, Skip), so a pending
  // "move on" is cancelled as soon as it starts leaving — not only on unmount.
  const isPresent = useIsPresent();
  useEffect(() => {
    if (!isPresent) clearTimeout(advance.current);
    return () => clearTimeout(advance.current);
  }, [isPresent]);

  // Single choice: show the selection for a beat, then move on. A second tap restarts the beat.
  const pickOne = (option: string) => {
    setPicked([option]);
    clearTimeout(advance.current);
    advance.current = setTimeout(() => onAnswer(option), 180);
  };

  const toggle = (option: string) =>
    setPicked((p) => (p.includes(option) ? p.filter((x) => x !== option) : [...p, option]));

  const submitOther = (text: string) => onAnswer(question.multi ? [...picked, text].join(SEP) : text);

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-2">
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight sm:text-4xl">{question.text}</h1>
        {(question.hint || question.multi) && <p className="text-muted">{question.hint ?? t("pickAll")}</p>}
      </div>

      <div className="flex flex-col gap-2.5" role={question.multi ? "group" : "radiogroup"}>
        {question.options.map((o) => (
          <OptionButton key={o} label={o} multi={question.multi} selected={picked.includes(o)} onClick={() => (question.multi ? toggle(o) : pickOne(o))} />
        ))}
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <OtherInput initial={init.other} onSubmit={submitOther} />
          </div>
          <button type="button" onClick={onSkip} className="min-h-12 shrink-0 px-1 text-[15px] text-muted hover:text-ink">
            {t("skip")} →
          </button>
        </div>
      </div>

      {question.multi && (
        <Button disabled={!picked.length} onClick={() => onAnswer(picked.join(SEP))} className="self-start">
          {t("continue")} →
        </Button>
      )}
    </div>
  );
}
