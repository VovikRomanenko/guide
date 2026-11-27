"use client";

import { NextIntlClientProvider } from "next-intl";
import type { Locale } from "@/i18n/config";
import { MESSAGES } from "@/i18n/messages";

/**
 * Shows a part of the page in the language of the request (questions, guide),
 * whatever the UI language is. The saved choice (cookie) is not touched.
 */
export function ContentLocale({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]}>
      <div lang={locale} className="contents">
        {children}
      </div>
    </NextIntlClientProvider>
  );
}
