"use client";

import { useTranslations } from "next-intl";
import { Logo } from "@/components/ui/Logo";
import { ArrowLeft } from "@/components/ui/icons/ArrowLeft";
import { LocaleSwitcher } from "@/components/ui/locale/LocaleSwitcher";

/** Back on the left, logo centered, language on the right (`language` replaces the app-wide switcher). */
export function AppHeader({ onBack, language = <LocaleSwitcher /> }: { onBack: () => void; language?: React.ReactNode }) {
  const t = useTranslations("common");

  return (
    <header className="grid h-14 grid-cols-[1fr_auto_1fr] items-center">
      <button type="button" onClick={onBack} aria-label={t("back")} className="-ml-2 flex size-11 items-center justify-center justify-self-start rounded-full text-muted hover:bg-line/50 hover:text-ink">
        <ArrowLeft />
      </button>
      <Logo />
      <div className="justify-self-end">{language}</div>
    </header>
  );
}
