"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

/** The guide couldn't be saved to IndexedDB, so there is nothing to open yet. */
export function SaveError({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations("ask");

  return (
    <div role="alert" className="flex flex-col items-start gap-4">
      <p className="text-2xl font-semibold">{t("saveError")}</p>
      <Button onClick={onRetry}>{t("retry")}</Button>
    </div>
  );
}
