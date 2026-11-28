"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { GuideRecord } from "@/lib/history/types";
import { timeAgo } from "@/lib/format/timeAgo";
import { DocumentIcon } from "@/components/ui/icons/DocumentIcon";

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
        className="flex min-h-16 items-center gap-5 py-4 transition hover:bg-line/30 sm:-mx-3 sm:rounded-xl sm:px-3"
      >
        <DocumentIcon className="ml-1 shrink-0 text-icon" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-medium leading-snug">{title}</p>
          <p className="mt-1 text-sm text-muted">
            {timeAgo(guide.createdAt, locale)}
            {!article && <span className="text-accent"> · {t("unfinished")}</span>}
          </p>
        </div>
      </Link>
    </li>
  );
}
