"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { LOCALE_LABELS, type Locale } from "@/i18n/config";
import { Button } from "@/components/ui/Button";

/** "Translate the guide?" — a bottom sheet on phones, a centered card on wider screens. */
export function TranslateDialog({ locale, onConfirm, onCancel }: { locale: Locale; onConfirm: () => void; onCancel: () => void }) {
  const t = useTranslations("guide.translate");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <motion.div
        className="absolute inset-0 bg-ink/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onCancel}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="translate-title"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="relative w-full max-w-md rounded-t-3xl bg-card p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-3xl"
      >
        <h2 id="translate-title" className="font-serif text-xl">
          {t("title")}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{t("text", { language: LOCALE_LABELS[locale] })}</p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onCancel}>
            {t("cancel")}
          </Button>
          <Button autoFocus onClick={onConfirm}>
            {t("confirm")}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
