"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { AppHeader } from "@/components/ui/AppHeader";
import { ContentLocale } from "@/components/ui/locale/ContentLocale";
import { GuideStoreProvider, useGuide } from "../store/GuideStoreProvider";
import { selectLocale } from "../store/selectors";
import { useGuideRecord } from "../hooks/useGuideRecord";
import { useArticleStream } from "../hooks/useArticleStream";
import { useTranslationStream } from "../hooks/useTranslationStream";
import { useIllustrations } from "../hooks/useIllustrations";
import { GuideView } from "./GuideView";
import { GuideLocaleSwitcher } from "./locale/GuideLocaleSwitcher";

export function GuideScreen({ id }: { id: string }) {
  return (
    <GuideStoreProvider>
      <GuideController id={id} />
    </GuideStoreProvider>
  );
}

/** Wires data sources into the store, then renders. */
function GuideController({ id }: { id: string }) {
  const router = useRouter();
  // Until the record is loaded — the UI language; then the guide's own.
  const uiLocale = useLocale();
  const locale = useGuide(selectLocale) ?? uiLocale;
  useGuideRecord(id);
  useArticleStream();
  useTranslationStream();
  useIllustrations();

  return (
    <main className="mx-auto min-h-dvh max-w-[680px] px-4 pb-safe pt-[env(safe-area-inset-top)]">
      <ContentLocale locale={locale}>
        <AppHeader onBack={() => router.push("/")} language={<GuideLocaleSwitcher />} />
        <GuideView />
      </ContentLocale>
    </main>
  );
}
