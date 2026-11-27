"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/config";
import { setLocale } from "@/i18n/actions";
import { LocalePicker } from "./LocalePicker";

/** The app's UI language: saved in a cookie, the page re-renders on the server. */
export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const pick = (next: Locale) =>
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });

  return <LocalePicker current={locale} onPick={pick} busy={pending} />;
}
