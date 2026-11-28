"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { useGuideActions } from "../../store/GuideStoreProvider";
import { AskDialog } from "./AskDialog";

/** Opens the question popup; asking closes it — the answer then streams in right here. */
export function AskButton() {
  const t = useTranslations("followUp");
  const { ask } = useGuideActions();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  const send = (question: string) => {
    ask(question);
    close();
  };

  return (
    <div className="flex justify-center">
      <Button variant="accent" onClick={() => setOpen(true)}>💬 {t("button")}</Button>
      <AnimatePresence>{open && <AskDialog onAsk={send} onClose={close} />}</AnimatePresence>
    </div>
  );
}
