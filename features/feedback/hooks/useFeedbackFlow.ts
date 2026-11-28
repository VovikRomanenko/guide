import { useEffect, useEffectEvent, useState } from "react";
import { isPositiveRating, type Feedback } from "@/lib/schemas";

/** How long "thank you" stays before the popup closes by itself. */
export const THANKS_MS = 3000;

export type FeedbackStep =
  | { name: "rate" }
  /** A low rating: ask what went wrong (the text is optional). */
  | { name: "comment"; rating: number }
  | { name: "thanks" };

/**
 * rate → (1–3 stars: comment) → thanks → closes after THANKS_MS.
 * `onSubmit` gets the final feedback once; saving it is the caller's job.
 */
export function useFeedbackFlow(onSubmit: (feedback: Feedback) => void, onClose: () => void) {
  const [step, setStep] = useState<FeedbackStep>({ name: "rate" });

  const submit = (feedback: Feedback) => {
    onSubmit(feedback);
    setStep({ name: "thanks" });
  };

  /** Also works on the comment step: changing your mind to 4–5 stars just thanks you. */
  const rate = (rating: number) => {
    if (isPositiveRating(rating)) submit({ rating });
    else setStep({ name: "comment", rating });
  };

  const sendComment = (comment: string) => {
    if (step.name !== "comment") return;
    const text = comment.trim();
    submit(text ? { rating: step.rating, comment: text } : { rating: step.rating });
  };

  const close = useEffectEvent(onClose);
  const thanking = step.name === "thanks";
  useEffect(() => {
    if (!thanking) return;
    const timer = setTimeout(close, THANKS_MS);
    return () => clearTimeout(timer);
  }, [thanking]);

  return { step, rate, sendComment };
}
