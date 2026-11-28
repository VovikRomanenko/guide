"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { HISTORY_LIMIT } from "@/lib/history/guides";

export function GuideNotFound() {
  const t = useTranslations("guide");

  return (
    <div className="flex flex-col items-start gap-4 pt-16">
      <h1 className="text-3xl font-semibold">{t("notFound")}</h1>
      <p className="text-muted">{t("notFoundHint", { limit: HISTORY_LIMIT })}</p>
      <Link href="/" className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 text-[15px] font-medium text-paper">
        {t("newGuide")}
      </Link>
    </div>
  );
}
