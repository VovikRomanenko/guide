"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useIsPresent } from "motion/react";
import type { Question } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons/ArrowRight";
import { Check } from "@/components/ui/icons/Check";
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

  const [otherOpen, setOtherOpen] = useState(Boolean(init.other));
  const [other, setOther] = useState(init.other);
  const text = other.trim();

  // Multi: the picks plus the free text. Single: only the free text (tapping an option answers on its own).
  const parts = question.multi ? [...picked, ...(text ? [text] : [])] : text ? [text] : [];
  const submit = () => {
    if (parts.length) onAnswer(parts.join(SEP));
  };

  // A field to fill in → "Done"; a multi-select without one → "Continue".
  const showSubmit = question.multi || otherOpen;

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-3">
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-balance sm:text-4xl">{question.text}</h1>
        {(question.hint || question.multi) && <p className="text-[15px] leading-relaxed text-muted">{question.hint ?? t("pickAll")}</p>}
      </div>

      <div className="flex flex-col gap-3" role={question.multi ? "group" : "radiogroup"}>
        {question.options.map((o) => (
          <OptionButton key={o} label={o} multi={question.multi} selected={picked.includes(o)} onClick={() => (question.multi ? toggle(o) : pickOne(o))} />
        ))}
        <OtherInput
          open={otherOpen}
          value={other}
          multi={question.multi}
          onOpen={() => setOtherOpen(true)}
          onChange={setOther}
          onSubmit={submit}
        />
      </div>

      <div className="flex flex-col items-center gap-3">
        {showSubmit && (
          <Button variant="accent" disabled={!parts.length} onClick={submit} className="w-full">
            {otherOpen ? (
              <>
                {t("done")} <Check />
              </>
            ) : (
              <>
                {t("continue")} <ArrowRight />
              </>
            )}
          </Button>
        )}
        <Button variant="ghost" onClick={onSkip}>
          {t("skip")} <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
