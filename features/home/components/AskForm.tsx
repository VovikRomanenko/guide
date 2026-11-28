"use client";

import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight } from "@/components/ui/icons/ArrowRight";
import { MAX_REQUEST_LENGTH as MAX } from "@/lib/limits";

export function AskForm({
  value,
  onChange,
  onSubmit,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: (v: string) => void;
}) {
  const t = useTranslations("home");
  const ref = useRef<HTMLTextAreaElement>(null);
  const canSubmit = value.trim().length > 2;
  // The field drops whatever doesn't fit (maxLength); say so, or a pasted text loses its end unnoticed.
  const [cut, setCut] = useState(false);
  const full = value.length >= MAX;

  // Pre-filled text (an off-topic question sent from a guide): the caret goes after it, so typing continues it.
  useEffect(() => {
    const el = ref.current;
    if (!el?.value) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, []);

  // Grow with the text instead of scrolling inside a tiny box.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    if (canSubmit) onSubmit(value.trim());
  };

  const onPaste = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    const room = MAX - (el.value.length - (el.selectionEnd - el.selectionStart));
    if (e.clipboardData.getData("text").length > room) setCut(true);
  };

  const change = (next: string) => {
    if (next.length < MAX) setCut(false);
    onChange(next);
  };

  // Enter sends, Shift+Enter adds a line (on phones the keyboard's "Go" sends).
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) submit(e);
  };

  return (
    <form onSubmit={submit} className="rounded-3xl border border-transparent bg-card p-4 shadow-[0_8px_30px_rgb(73_57_232/0.07)] transition-colors focus-within:border-accent/30">
      <label htmlFor="ask" className="sr-only">{t("inputLabel")}</label>
      <textarea
        id="ask"
        ref={ref}
        rows={2}
        autoFocus
        maxLength={MAX}
        enterKeyHint="go"
        value={value}
        onChange={(e) => change(e.target.value)}
        onPaste={onPaste}
        aria-describedby="ask-length"
        onKeyDown={onKeyDown}
        placeholder={t("placeholder")}
        className="block max-h-60 w-full resize-none bg-transparent px-2 py-1 text-lg leading-snug outline-none placeholder:text-muted max-sm:text-base"
      />
      <div className="mt-3 flex items-center justify-between pl-2">
        <span id="ask-length" aria-live="polite" className={`text-xs ${full ? "text-danger" : "text-muted"}`}>
          {cut ? `${t("truncated", { max: MAX })} · ` : ""}
          {value.length > MAX * 0.8 ? `${value.length}/${MAX}` : ""}
        </span>
        {/* Grey until there's enough to send, then the accent. */}
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-[15px] font-semibold text-white transition-colors duration-200 active:scale-[0.98] disabled:bg-idle disabled:text-idle-ink disabled:active:scale-100"
        >
          {t("submit")}
          <ArrowRight />
        </button>
      </div>
    </form>
  );
}
