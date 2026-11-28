"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { GuideRecord } from "@/lib/history/types";
import { timeAgo } from "@/lib/format/timeAgo";

/** Opens the saved guide; a finished one is read from IndexedDB without a new request. */
export function RecentGuideItem({ guide }: { guide: GuideRecord }) {
  const t = useTranslations("home");
  const locale = useLocale();
  const article = guide.articles[guide.locale];
  const title = article?.title ?? guide.request;

  return (
    <li>
      <Link
        href={`/guide/${guide.id}`}
        className="group flex min-h-14 items-center gap-3 py-3 transition hover:bg-line/30 sm:-mx-3 sm:rounded-xl sm:px-3"
      >
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-[1.05rem] leading-snug">{title}</p>
          <p className="mt-0.5 text-sm text-muted">
            {timeAgo(guide.createdAt, locale)}
            {!article && <span className="text-accent"> · {t("unfinished")}</span>}
          </p>
        </div>
        <span aria-hidden className="text-muted transition group-hover:translate-x-0.5 group-hover:text-ink">
          →
        </span>
      </Link>
    </li>
  );
}
