"use client";

import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/Skeleton";

/** Looks like the question screen that is about to appear. */
export function QuestionsLoading() {
  const t = useTranslations("ask");

  return (
    <div className="flex flex-col gap-6" aria-busy>
      <div className="space-y-3">
        <h1 className="text-[32px] font-bold leading-[1.15] tracking-tight text-balance text-muted sm:text-4xl">{t("loading")}</h1>
        <p className="text-[15px] leading-relaxed text-muted">{t("loadingHint")}</p>
      </div>
      {/* Same size as the option cards: three options + "Something else…". */}
      <div className="flex flex-col gap-3">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 rounded-[20px]" />
        ))}
      </div>
    </div>
  );
}
