"use client";

import { useCallback, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import type { Locale } from "@/i18n/config";
import { useDismiss } from "@/hooks/useDismiss";
import { LocaleMenu } from "./LocaleMenu";

/** The language button with its menu. What a pick does is up to the caller. */
export function LocalePicker({ current, onPick, busy = false }: { current: Locale; onPick: (l: Locale) => void; busy?: boolean }) {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  const pick = (next: Locale) => {
    close();
    if (next !== current) onPick(next);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={t("language")}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        disabled={busy}
        onClick={() => setOpen((o) => !o)}
        className={`flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors hover:bg-line/50 ${open ? "bg-line/50" : ""} ${busy ? "opacity-50" : ""}`}
      >
        <span className="uppercase">{current}</span>
        <span aria-hidden className={`text-[10px] text-muted transition-transform ${open ? "rotate-180" : ""}`}>▼</span>
      </button>

      <AnimatePresence>{open && <LocaleMenu id={menuId} current={current} onPick={pick} />}</AnimatePresence>
    </div>
  );
}
