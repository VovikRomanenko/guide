"use client";

import { useTranslations } from "next-intl";
import { listOf } from "@/components/blocks/listOf";
import { useGuide } from "../../store/GuideStoreProvider";
import { selectPersonalization } from "../../store/selectors";

/** How the person's answers shaped this guide — personalization made visible. */
export function WrittenForYou() {
  const t = useTranslations("guide");
  const lines = listOf(useGuide(selectPersonalization));
  if (!lines.length) return null;

  return (
    <section aria-labelledby="written-for-you" className="rounded-2xl bg-accent-soft/60 p-4">
      <h2 id="written-for-you" className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">
        {t("writtenForYou")}
      </h2>
      <ul className="space-y-1.5 text-[0.95rem] leading-snug">
        {lines.map((line, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className="text-accent">
              ✓
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
