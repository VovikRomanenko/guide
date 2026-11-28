"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { MAX_QUESTION_LENGTH } from "@/lib/limits";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";

const TITLE_ID = "ask-title";

/** "Still have a question?" — one free-text question about this guide. */
export function AskDialog({ onAsk, onClose }: { onAsk: (question: string) => void; onClose: () => void }) {
  const t = useTranslations("followUp");
  const [text, setText] = useState("");
  const question = text.trim();

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (question) onAsk(question);
  };

  return (
    <Sheet labelledBy={TITLE_ID} onClose={onClose}>
      <form onSubmit={send} className="flex flex-col gap-3">
        <h2 id={TITLE_ID} className="text-xl font-semibold">
          {t("title")}
        </h2>
        <p className="text-[15px] leading-relaxed text-muted">{t("hint")}</p>
        <textarea
          autoFocus
          rows={3}
          value={text}
          maxLength={MAX_QUESTION_LENGTH}
          onChange={(e) => setText(e.target.value)}
          aria-label={t("title")}
          placeholder={t("placeholder")}
          className="resize-none rounded-2xl border border-line bg-paper p-4 text-[16px] leading-relaxed outline-none placeholder:text-muted/70 focus:border-ink/40"
        />
        <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="ghost" onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button type="submit" variant="accent" disabled={!question}>
            {t("send")}
          </Button>
        </div>
      </form>
    </Sheet>
  );
}
