"use client";

import { useTranslations } from "next-intl";
import { useRecentGuides } from "../hooks/useRecentGuides";
import { RecentGuideItem } from "./RecentGuideItem";

/** Guides saved on this device. Hidden until there is at least one. */
export function RecentGuides() {
  const t = useTranslations("home");
  const guides = useRecentGuides();

  if (!guides?.length) return null;

  return (
    <section aria-labelledby="recent-title" className="pb-8">
      <h2 id="recent-title" className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
        {t("recent")}
      </h2>
      <ul className="divide-y divide-line border-y border-line">
        {guides.map((guide) => (
          <RecentGuideItem key={guide.id} guide={guide} />
        ))}
      </ul>
    </section>
  );
}
