"use client";

import { useTranslations } from "next-intl";
import { SkeletonText } from "@/components/ui/Skeleton";
import { useGuide } from "../store/GuideStoreProvider";

/** Shown under the last block while the model keeps writing (or translating). */
export function StreamStatus() {
  const t = useTranslations("guide");
  const translating = useGuide((s) => s.job === "translate");

  return (
    <div className="flex flex-col gap-3 pt-2" aria-live="polite">
      <p className="flex items-center gap-2 text-sm text-muted">
        <span className="size-2 animate-pulse rounded-full bg-accent" />
        {t(translating ? "translating" : "writing")}
      </p>
      <SkeletonText lines={3} />
    </div>
  );
}
