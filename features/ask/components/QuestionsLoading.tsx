"use client";

import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/Skeleton";

/** Looks like the question screen that is about to appear. */
export function QuestionsLoading() {
  const t = useTranslations("ask");

  return (
    <div className="flex flex-col gap-6" aria-busy>
      <div className="space-y-2">
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-muted sm:text-4xl">{t("loading")}</h1>
        <p className="text-muted">{t("loadingHint")}</p>
      </div>
      <div className="flex flex-col gap-2.5">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-14 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
