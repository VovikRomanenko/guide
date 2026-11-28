"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { GuideIllustration } from "./GuideIllustration";

const STEPS = ["situation", "steps"] as const;
/** How long the first step "works" before the second one starts. */
const FIRST_STEP_MS = 1000;

/**
 * Shown before the model sends anything. The steps are for show:
 * the first one ticks off after a few seconds, the last one spins until the first block arrives.
 */
export function GuidePreparing() {
  const t = useTranslations("guide.preparing");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setActive(1), FIRST_STEP_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 py-6 text-center" role="status" aria-live="polite">
      <GuideIllustration className="size-32" />
      <div className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-balance">{t("title")}</h1>
        <p className="text-[15px] leading-relaxed text-balance text-muted">{t("hint")}</p>
      </div>
      <ul className="flex w-full flex-col gap-5 rounded-[24px] bg-card p-6 text-left">
        {STEPS.map((step, i) => (
          <Step key={step} state={i < active ? "done" : i === active ? "active" : "waiting"} label={t(step)} />
        ))}
      </ul>
      <p className="text-sm text-muted">{t("almost")}</p>
    </div>
  );
}

function Step({ state, label }: { state: "done" | "active" | "waiting"; label: string }) {
  return (
    <li className={`flex items-center gap-3 text-base ${state === "active" ? "font-medium text-accent" : state === "waiting" ? "text-muted" : ""}`}>
      {state === "done" ? (
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
          <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
      ) : state === "active" ? (
        <span aria-hidden className="size-7 shrink-0 animate-spin rounded-full border-[3px] border-accent-soft border-t-accent" />
      ) : (
        <span aria-hidden className="size-7 shrink-0 rounded-full border-[3px] border-line" />
      )}
      {label}
    </li>
  );
}
