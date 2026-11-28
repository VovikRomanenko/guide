"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { SkeletonText } from "@/components/ui/Skeleton";
import { useGuide, useGuideActions } from "../../store/GuideStoreProvider";
import { selectFollowUpStatus } from "../../store/selectors";

/** Under the answer: "writing…" while it streams, a retry if it broke. Nothing once done. */
export function FollowUpProgress() {
  const t = useTranslations("followUp");
  const status = useGuide(selectFollowUpStatus);
  const { followUpRetry } = useGuideActions();

  if (status === "streaming") {
    return (
      <div className="flex flex-col gap-3" aria-live="polite">
        <p className="flex items-center gap-2 text-sm text-muted">
          <span className="size-2 animate-pulse rounded-full bg-accent" />
          {t("writing")}
        </p>
        <SkeletonText lines={2} />
      </div>
    );
  }

  if (status === "error") {
    return (
      <div role="alert" className="flex flex-col items-start gap-3 rounded-2xl border border-line bg-card p-4">
        <p className="font-medium">{t("error")}</p>
        <Button onClick={followUpRetry}>{t("retry")}</Button>
      </div>
    );
  }

  return null;
}
