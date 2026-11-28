"use client";

import { useTranslations } from "next-intl";
import { MAX_ANSWER_LENGTH } from "@/lib/limits";
import { Marker } from "./OptionButton";

/**
 * "Something else…": looks like one more option; a tap turns it into a field in the same place.
 * The text lives in the card, which shows the Done button under the options.
 */
export function OtherInput({
  open,
  value,
  multi,
  onOpen,
  onChange,
  onSubmit,
}: {
  open: boolean;
  value: string;
  multi: boolean;
  onOpen: () => void;
  onChange: (text: string) => void;
  onSubmit: () => void;
}) {
  const t = useTranslations("ask");

  if (!open) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="flex min-h-16 w-full items-center gap-3.5 rounded-[20px] border-[1.5px] border-transparent bg-card px-5 py-3.5 text-left text-[16px] transition hover:border-line active:scale-[0.99]"
      >
        <Marker multi={multi} />
        <span className="flex-1">{t("other")}</span>
      </button>
    );
  }

  return (
    <input
      autoFocus
      value={value}
      maxLength={MAX_ANSWER_LENGTH}
      enterKeyHint="done"
      aria-label={t("other")}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !e.nativeEvent.isComposing) {
          e.preventDefault();
          onSubmit();
        }
      }}
      placeholder={t("otherPlaceholder")}
      className="min-h-16 w-full rounded-[20px] border-[1.5px] border-accent bg-card px-5 py-3.5 text-[16px] outline-none placeholder:text-muted/70"
    />
  );
}
