"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { FeedbackDialog } from "@/features/feedback/components/FeedbackDialog";
import { FeedbackGiven } from "@/features/feedback/components/FeedbackGiven";
import { useGuide } from "../store/GuideStoreProvider";
import { selectFeedback } from "../store/selectors";
import { useSaveFeedback } from "../hooks/useSaveFeedback";

/** Under the finished article: "Leave feedback", or the rating once it's given (one per guide). */
export function GuideFeedback() {
  const t = useTranslations("feedback");
  const feedback = useGuide(selectFeedback);
  const save = useSaveFeedback();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <footer className="flex justify-center border-t border-line pt-8">
      {feedback ? (
        <FeedbackGiven rating={feedback.rating} />
      ) : (
        <Button variant="ghost" onClick={() => setOpen(true)} className="border border-line">
          ☆ {t("button")}
        </Button>
      )}
      {/* Stays open over the "given" line while it thanks the person, then closes itself. */}
      <AnimatePresence>{open && <FeedbackDialog onSubmit={save} onClose={close} />}</AnimatePresence>
    </footer>
  );
}
