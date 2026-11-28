"use client";

import { useTranslations } from "next-intl";
import { Skeleton } from "@/components/ui/Skeleton";
import { useGuide } from "../../store/GuideStoreProvider";
import { selectReadingMinutes, selectTitle } from "../../store/selectors";

export function ArticleTitle() {
  const t = useTranslations("guide");
  const title = useGuide(selectTitle);
  const minutes = useGuide(selectReadingMinutes);

  return (
    <div>
      {title ? (
        <h1 className="text-[1.75rem] font-bold leading-[1.15] tracking-tight sm:text-5xl">{title}</h1>
      ) : (
        <Skeleton className="h-10 w-3/4" />
      )}
      {minutes ? <p className="mt-3 text-sm text-muted">{t("readingTime", { minutes: Math.round(minutes) })}</p> : null}
    </div>
  );
}
