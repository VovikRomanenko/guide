"use client";

import { useTranslations } from "next-intl";
import { MAX_RATING } from "@/lib/schemas";

/** Replaces the button once the guide is rated: "Thanks for your feedback ★★★★☆". */
export function FeedbackGiven({ rating }: { rating: number }) {
  const t = useTranslations("feedback");

  return (
    <p className="flex items-center justify-center gap-2 text-[15px] text-muted">
      {t("given")}
      <span role="img" aria-label={t("star", { count: rating })} className="tracking-wider">
        <span className="text-accent">{"★".repeat(rating)}</span>
        <span className="text-line">{"★".repeat(MAX_RATING - rating)}</span>
      </span>
    </p>
  );
}
