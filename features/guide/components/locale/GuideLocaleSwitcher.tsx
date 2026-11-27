"use client";

import { useCallback, useState } from "react";
import { useLocale } from "next-intl";
import { AnimatePresence } from "motion/react";
import type { Locale } from "@/i18n/config";
import { saveLocale } from "@/lib/history/guides";
import { LocalePicker } from "@/components/ui/locale/LocalePicker";
import { useGuide, useGuideActions, useGuideStoreApi } from "../../store/GuideStoreProvider";
import { selectLocale, selectStatus } from "../../store/selectors";
import { TranslateDialog } from "./TranslateDialog";

/**
 * The guide's language. A saved language opens at once (no request);
 * a new one asks first, then translates.
 */
export function GuideLocaleSwitcher() {
  const store = useGuideStoreApi();
  const uiLocale = useLocale();
  const locale = useGuide(selectLocale) ?? uiLocale;
  const status = useGuide(selectStatus);
  const { showLocale, translate } = useGuideActions();
  const [asking, setAsking] = useState<Locale | null>(null);

  const pick = (next: Locale) => {
    const { record } = store.getState();
    if (!record) return;
    if (record.articles[next]) {
      showLocale(next);
      void saveLocale(record.id, next);
    } else {
      setAsking(next);
    }
  };

  const cancel = useCallback(() => setAsking(null), []);
  const confirm = () => {
    if (asking) translate(asking);
    setAsking(null);
  };

  return (
    <>
      <LocalePicker current={locale} onPick={pick} busy={status === "loading" || status === "streaming"} />
      <AnimatePresence>{asking && <TranslateDialog locale={asking} onConfirm={confirm} onCancel={cancel} />}</AnimatePresence>
    </>
  );
}
