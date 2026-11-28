"use client";

import { useTranslations } from "next-intl";

/** A full-width line split into one segment per question; done + current are filled. */
export function StepProgress({ index, total }: { index: number; total: number }) {
  const t = useTranslations("ask");

  return (
    <div
      role="progressbar"
      aria-valuenow={index + 1}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={t("step", { current: index + 1, total })}
      className="flex gap-1.5"
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-line">
          <span
            className="block h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: i <= index ? "100%" : "0%" }}
          />
        </span>
      ))}
    </div>
  );
}
