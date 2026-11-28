"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { MAX_ANSWER_LENGTH } from "@/lib/limits";

/** "Something else…" link that turns into a free-text field. */
export function OtherInput({ initial = "", onSubmit }: { initial?: string; onSubmit: (text: string) => void }) {
  const t = useTranslations("ask");
  const [open, setOpen] = useState(Boolean(initial));
  const [text, setText] = useState(initial);

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="min-h-12 px-1 text-left text-[15px] text-muted underline-offset-4 hover:text-ink hover:underline">
        ✎ {t("other")}
      </button>
    );
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) onSubmit(text.trim());
  };

  return (
    <form onSubmit={submit} className="flex items-center gap-2 rounded-2xl border border-ink/40 bg-card p-1.5 pl-4">
      <input
        autoFocus
        value={text}
        maxLength={MAX_ANSWER_LENGTH}
        enterKeyHint="done"
        onChange={(e) => setText(e.target.value)}
        placeholder={t("otherPlaceholder")}
        className="min-h-11 flex-1 bg-transparent text-[16px] outline-none placeholder:text-muted/70"
      />
      <button type="submit" disabled={!text.trim()} className="min-h-11 rounded-xl bg-ink px-4 text-sm font-medium text-paper disabled:opacity-30">
        {t("otherSubmit")}
      </button>
    </form>
  );
}
