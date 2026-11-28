import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { LazyMotion, domAnimation } from "motion/react";
import type { Locale } from "@/i18n/config";
import { MESSAGES } from "@/i18n/messages";

/** Renders with what the app provides around every screen: UI strings and animation features. */
export function renderUI(ui: ReactNode, { locale = "en" }: { locale?: Locale } = {}) {
  return render(
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]}>
      <LazyMotion features={domAnimation}>{ui}</LazyMotion>
    </NextIntlClientProvider>,
  );
}
