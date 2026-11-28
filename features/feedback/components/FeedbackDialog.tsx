"use client";

import { useTranslations } from "next-intl";
import type { Feedback } from "@/lib/schemas";
import { Sheet } from "@/components/ui/Sheet";
import { useFeedbackFlow } from "../hooks/useFeedbackFlow";
import { StarRating } from "./StarRating";
import { FeedbackComment } from "./FeedbackComment";
import { FeedbackThanks } from "./FeedbackThanks";

type Props = { onSubmit: (feedback: Feedback) => void; onClose: () => void };

const TITLE_ID = "feedback-title";

/** Stars → (low rating: what went wrong?) → thank you, then it closes by itself. */
export function FeedbackDialog({ onSubmit, onClose }: Props) {
  const t = useTranslations("feedback");
  const { step, rate, sendComment } = useFeedbackFlow(onSubmit, onClose);

  return (
    <Sheet labelledBy={TITLE_ID} onClose={onClose}>
      {step.name === "thanks" ? (
        <FeedbackThanks titleId={TITLE_ID} />
      ) : (
        <div className="flex flex-col gap-5">
          <h2 id={TITLE_ID} className="text-center text-xl font-semibold">
            {t("title")}
          </h2>
          <StarRating value={step.name === "comment" ? step.rating : undefined} onRate={rate} />
          {step.name === "comment" && <FeedbackComment onSend={sendComment} />}
        </div>
      )}
    </Sheet>
  );
}
