"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MAX_RATING } from "@/lib/schemas";

const STARS = Array.from({ length: MAX_RATING }, (_, i) => i + 1);

/** Tap a star to rate. On a mouse, the stars up to the hovered one light up first. */
export function StarRating({ value, onRate }: { value?: number; onRate: (rating: number) => void }) {
  const t = useTranslations("feedback");
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? value ?? 0;

  return (
    <div role="group" aria-label={t("ratingLabel")} className="flex justify-center gap-1" onPointerLeave={() => setHover(null)}>
      {STARS.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onRate(n)}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(n)}
          aria-label={t("star", { count: n })}
          aria-pressed={value === n}
          className={`flex size-12 items-center justify-center rounded-full text-[32px] leading-none transition active:scale-90 ${n <= shown ? "text-accent" : "text-line"}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
