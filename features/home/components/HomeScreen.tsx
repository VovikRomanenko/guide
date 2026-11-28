"use client";

import { useTranslations } from "next-intl";
import { Logo } from "@/components/ui/Logo";
import { LocaleSwitcher } from "@/components/ui/locale/LocaleSwitcher";
import { AskBox } from "./AskBox";
import { RecentGuides } from "./RecentGuides";

/** `draft`: text the input starts with. */
export function HomeScreen({ draft = "" }: { draft?: string }) {
  const t = useTranslations("home");

  return (
    <main className="mx-auto flex min-h-dvh max-w-[680px] flex-col px-4 pb-safe pt-[max(1rem,env(safe-area-inset-top))]">
      <header className="flex items-center justify-between">
        <Logo />
        <LocaleSwitcher />
      </header>

      {/* Phone: the title in the middle of the free space, the input and saved guides at the bottom, within thumb reach.
          Wider screens: it all stays together in the middle. */}
      <section className="flex flex-1 flex-col gap-6 pb-4 pt-10 sm:justify-center sm:py-16">
        <div className="flex flex-1 flex-col justify-center space-y-3 text-center sm:flex-none">
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">{t("title")}</h1>
          <p className="text-muted text-balance">{t("subtitle")}</p>
        </div>

        <AskBox initial={draft} />
        <RecentGuides />
      </section>
    </main>
  );
}
