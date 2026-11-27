"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { useGuideActions } from "../store/GuideStoreProvider";

export function StreamError() {
  const t = useTranslations("guide");
  const { retry } = useGuideActions();

  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-2xl border border-line bg-card p-4">
      <div>
        <p className="font-medium">{t("error")}</p>
        <p className="text-sm text-muted">{t("errorHint")}</p>
      </div>
      <Button onClick={retry}>{t("retry")}</Button>
    </div>
  );
}
