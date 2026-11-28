"use client";

import { useTranslations } from "next-intl";
import { LOCALE_LABELS, type Locale } from "@/i18n/config";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";

/** "Translate the guide?" */
export function TranslateDialog({ locale, onConfirm, onCancel }: { locale: Locale; onConfirm: () => void; onCancel: () => void }) {
  const t = useTranslations("guide.translate");

  return (
    <Sheet labelledBy="translate-title" onClose={onCancel}>
      <h2 id="translate-title" className="text-xl font-semibold">
        {t("title")}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{t("text", { language: LOCALE_LABELS[locale] })}</p>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onCancel}>
          {t("cancel")}
        </Button>
        <Button variant="accent" autoFocus onClick={onConfirm}>
          {t("confirm")}
        </Button>
      </div>
    </Sheet>
  );
}
