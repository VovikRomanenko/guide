"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { AppHeader } from "@/components/ui/AppHeader";
import { ContentLocale } from "@/components/ui/locale/ContentLocale";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { GuideStoreProvider, useGuide } from "../store/GuideStoreProvider";
import { selectLocale } from "../store/selectors";
import { useGuideRecord } from "../hooks/useGuideRecord";
import { useArticleStream } from "../hooks/useArticleStream";
import { useTranslationStream } from "../hooks/useTranslationStream";
import { useIllustrations } from "../hooks/useIllustrations";
import { usePreloadBlocks } from "../hooks/usePreloadBlocks";
import { useFollowUpStream } from "../hooks/useFollowUpStream";
import { GuideView } from "./GuideView";
import { GuideLocaleSwitcher } from "./locale/GuideLocaleSwitcher";

export function GuideScreen({ id }: { id: string }) {
  return (
    <GuideStoreProvider>
      <GuideSync id={id} />
      <GuideLayout />
    </GuideStoreProvider>
  );
}

/**
 * Wires data sources into the store. Renders nothing: the stream hooks update on every chunk,
 * and as a sibling of the layout those updates don't re-render the page.
 */
function GuideSync({ id }: { id: string }) {
  useGuideRecord(id);
  useArticleStream();
  useTranslationStream();
  useIllustrations();
  usePreloadBlocks();
  useFollowUpStream();
  return null;
}

function GuideLayout() {
  const router = useRouter();
  const t = useTranslations("guide");
  // Until the record is loaded — the UI language; then the guide's own.
  const uiLocale = useLocale();
  const locale = useGuide(selectLocale) ?? uiLocale;

  return (
    <main className="mx-auto min-h-dvh max-w-[680px] px-4 pb-safe pt-[env(safe-area-inset-top)]">
      <ContentLocale locale={locale}>
        <AppHeader onBack={() => router.push("/")} language={<GuideLocaleSwitcher />} />
        <GuideView />
        <ScrollToTop label={t("scrollTop")} />
      </ContentLocale>
    </main>
  );
}
