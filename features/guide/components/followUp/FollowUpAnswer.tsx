"use client";

import { useTranslations } from "next-intl";
import { useGuide } from "../../store/GuideStoreProvider";
import {
  selectFollowUpBlockCount,
  selectFollowUpLocale,
  selectFollowUpQuestion,
  selectFollowUpStatus,
} from "../../store/selectors";
import { FollowUpBlock } from "./FollowUpBlock";
import { FollowUpProgress } from "./FollowUpProgress";
import { OffTopicCard } from "./OffTopicCard";

/** The person's question, then the answer blocks as they stream in — or the offer of a new guide. */
export function FollowUpAnswer() {
  const t = useTranslations("followUp");
  const question = useGuide(selectFollowUpQuestion);
  // Written in the language it was asked in — it stays so when the guide is translated.
  const locale = useGuide(selectFollowUpLocale);
  const count = useGuide(selectFollowUpBlockCount);
  const offTopic = useGuide(selectFollowUpStatus) === "offTopic";

  return (
    <section aria-labelledby="follow-up-question" lang={locale} className="flex flex-col gap-6 border-t border-line pt-8">
      <div className="self-end rounded-2xl rounded-br-md bg-accent-soft/60 px-4 py-3 sm:max-w-[85%]">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">{t("yourQuestion")}</p>
        <h2 id="follow-up-question" className="text-[1.05rem] leading-snug">
          {question}
        </h2>
      </div>
      {Array.from({ length: count }, (_, i) => (
        <FollowUpBlock key={i} index={i} />
      ))}
      {offTopic ? <OffTopicCard /> : <FollowUpProgress />}
    </section>
  );
}
