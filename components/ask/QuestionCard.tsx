"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Question } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { OptionButton } from "./OptionButton";
import { OtherInput } from "./OtherInput";

const SEP = ", ";

/** Splits a previous answer back into picked options + free text. */
function restore(q: Question, previous?: string) {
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
  const init = restore(question, previous);
  const [picked, setPicked] = useState<string[]>(init.picked);

  // Single choice: show the selection for a beat, then move on.
  const pickOne = (option: string) => {
    setPicked([option]);
    setTimeout(() => onAnswer(option), 180);
  };

  const toggle = (option: string) =>
    setPicked((p) => (p.includes(option) ? p.filter((x) => x !== option) : [...p, option]));

  const submitOther = (text: string) => onAnswer(question.multi ? [...picked, text].join(SEP) : text);

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-2">
        <h1 className="font-serif text-[28px] leading-tight tracking-tight sm:text-4xl">{question.text}</h1>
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
