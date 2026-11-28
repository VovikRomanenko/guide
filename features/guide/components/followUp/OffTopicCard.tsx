"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/Button";
import { useGuide, useGuideActions } from "../../store/GuideStoreProvider";
import { selectFollowUpQuestion, selectTitle } from "../../store/selectors";
import { AskDialog } from "./AskDialog";

/**
 * The question needs its own guide: offer to write one (home, with the question already typed in —
 * the person can still edit it) or to ask something else here, right away in the question popup.
 * Cancelling the popup keeps this card.
 */
export function OffTopicCard() {
  const t = useTranslations("followUp.offTopic");
  const router = useRouter();
  const question = useGuide(selectFollowUpQuestion) ?? "";
  const guide = useGuide(selectTitle) ?? "";
  const { followUpReset, ask } = useGuideActions();
  const [asking, setAsking] = useState(false);
  const close = useCallback(() => setAsking(false), []);

  // `ask` takes only a guide with no question yet, so the off-topic one goes first.
  const askOther = (next: string) => {
    followUpReset();
    ask(next);
  };

  return (
    <m.div
      role="status"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex flex-col gap-4 rounded-2xl border border-line bg-card p-5"
    >
      <div>
        <p className="text-xl font-semibold">{t("title")}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">{t("text", { guide })}</p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button onClick={() => router.push(`/?q=${encodeURIComponent(question)}`)}>{t("newGuide")}</Button>
        <Button variant="ghost" onClick={() => setAsking(true)}>
          {t("askOther")}
        </Button>
      </div>
      <AnimatePresence>{asking && <AskDialog onAsk={askOther} onClose={close} />}</AnimatePresence>
    </m.div>
  );
}
