"use client";

import { useEffect, useEffectEvent, type ReactNode } from "react";
import * as m from "motion/react-m";

type Props = {
  /** id of the heading inside — the dialog's accessible name. */
  labelledBy: string;
  /** Escape or a tap on the backdrop. */
  onClose: () => void;
  children: ReactNode;
};

/**
 * A modal: a bottom sheet on phones, a centered card on wider screens.
 * Render it inside <AnimatePresence> so it animates out too.
 */
export function Sheet({ labelledBy, onClose, children }: Props) {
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
        {children}
      </m.div>
    </div>
  );
}
