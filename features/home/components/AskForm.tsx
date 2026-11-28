"use client";

import { useEffect, useRef, type FormEvent, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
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

  // Enter sends, Shift+Enter adds a line (on phones the keyboard's "Go" sends).
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) submit(e);
  };

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-card p-2 shadow-sm focus-within:border-ink/40">
      <label htmlFor="ask" className="sr-only">{t("inputLabel")}</label>
      <textarea
        id="ask"
        ref={ref}
        rows={2}
        autoFocus
        maxLength={MAX}
        enterKeyHint="go"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={t("placeholder")}
        className="block max-h-60 w-full resize-none bg-transparent px-3 py-2 font-serif text-lg leading-snug outline-none placeholder:text-muted/70"
      />
      <div className="flex items-center justify-between pl-3">
        <span className="text-xs text-muted">{value.length > MAX * 0.8 ? `${value.length}/${MAX}` : ""}</span>
        <Button type="submit" disabled={!canSubmit}>
          {t("submit")}
        </Button>
      </div>
    </form>
  );
}
