"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { MAX_FEEDBACK_LENGTH } from "@/lib/limits";
import { Button } from "@/components/ui/Button";

/** "What didn't you like?" — sending without text is fine: the rating alone counts. */
export function FeedbackComment({ onSend }: { onSend: (comment: string) => void }) {
  const t = useTranslations("feedback");
  const [text, setText] = useState("");

  const send = (e: FormEvent) => {
    e.preventDefault();
    onSend(text);
  };

  return (
    <form onSubmit={send} className="flex flex-col gap-3">
      <label htmlFor="feedback-comment" className="text-[15px] text-muted">
        {t("commentLabel")}
      </label>
      <textarea
        id="feedback-comment"
        autoFocus
        rows={4}
        value={text}
        maxLength={MAX_FEEDBACK_LENGTH}
        onChange={(e) => setText(e.target.value)}
        placeholder={t("commentPlaceholder")}
        className="resize-none rounded-2xl border border-line bg-paper p-4 text-[16px] leading-relaxed outline-none placeholder:text-muted/70 focus:border-ink/40"
      />
      <Button type="submit" variant="accent">{t("send")}</Button>
    </form>
  );
}
