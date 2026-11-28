"use client";

import { useTranslations } from "next-intl";
import { Chip } from "@/components/ui/Chip";

const EXAMPLES = ["tire", "mortgage", "sourdough"] as const;

/** Tapping an example fills the input — the person can still edit it. */
export function ExampleChips({ onPick }: { onPick: (text: string) => void }) {
  const t = useTranslations("home");

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted">{t("try")}</span>
      {EXAMPLES.map((key) => (
        <Chip key={key} type="button" onClick={() => onPick(t(`examples.${key}`))}>
          {t(`examples.${key}`)}
        </Chip>
      ))}
    </div>
  );
}
