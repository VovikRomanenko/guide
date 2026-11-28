"use client";

import { useTranslations } from "next-intl";
import * as m from "motion/react-m";

/** The same thank-you for every rating. `titleId` keeps the dialog named once the stars are gone. */
export function FeedbackThanks({ titleId }: { titleId: string }) {
  const t = useTranslations("feedback");

  return (
    <m.div
      role="status"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex flex-col items-center gap-2 py-4 text-center"
    >
      <span aria-hidden className="text-4xl">
        🙏
      </span>
      <h2 id={titleId} className="text-xl font-semibold">
        {t("thanksTitle")}
      </h2>
      <p className="text-[15px] leading-relaxed text-muted">{t("thanksText")}</p>
    </m.div>
  );
}
