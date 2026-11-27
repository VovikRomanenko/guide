"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

export function QuestionsError({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations("ask");

  return (
    <div className="flex flex-col items-start gap-4">
      <p className="font-serif text-2xl">{t("error")}</p>
      <Button onClick={onRetry}>{t("retry")}</Button>
    </div>
  );
}
