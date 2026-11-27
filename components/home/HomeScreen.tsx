"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Logo } from "@/components/ui/Logo";
import { LocaleSwitcher } from "@/components/ui/locale/LocaleSwitcher";
import { AskForm } from "./AskForm";
import { ExampleChips } from "./ExampleChips";
import { RecentGuides } from "./RecentGuides";

export function HomeScreen() {
  const t = useTranslations("home");
  const router = useRouter();
  const [value, setValue] = useState("");

  const start = (request: string) => router.push(`/ask?q=${encodeURIComponent(request)}`);

  return (
    <main className="mx-auto flex min-h-dvh max-w-[680px] flex-col px-4 pb-safe pt-[max(1rem,env(safe-area-inset-top))]">
      <header className="flex items-center justify-between">
        <Logo />
        <LocaleSwitcher />
      </header>

      <section className="flex flex-1 flex-col justify-center gap-6 py-10 sm:py-16">
        <div className="space-y-3">
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">{t("title")}</h1>
          <p className="text-muted">{t("subtitle")}</p>
        </div>

        <AskForm value={value} onChange={setValue} onSubmit={start} />
        <ExampleChips onPick={setValue} />
      </section>

      <RecentGuides />
    </main>
  );
}
