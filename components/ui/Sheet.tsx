"use client";

import { useEffect, useEffectEvent, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import * as m from "motion/react-m";

type Props = {
  /** id of the heading inside — the dialog's accessible name. */
  labelledBy: string;
  /** Escape, a tap on the backdrop or the × in the corner. */
  onClose: () => void;
  children: ReactNode;
};

/**
 * A modal: a bottom sheet on phones, a centered card on wider screens.
 * Render it inside <AnimatePresence> so it animates out too.
 */
export function Sheet({ labelledBy, onClose, children }: Props) {
  const t = useTranslations("common");
  // An Effect Event: the listener always calls the latest onClose without re-subscribing.
  const close = useEffectEvent(onClose);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <m.div
        className="absolute inset-0 bg-ink/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <m.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="relative w-full max-w-md rounded-t-3xl bg-card p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full text-muted transition hover:bg-paper hover:text-ink active:scale-95"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        {children}
      </m.div>
    </div>
  );
}
