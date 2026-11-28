"use client";

import * as m from "motion/react-m";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/i18n/config";

/**
 * A plain list of buttons shown by LocalePicker (disclosure pattern): Tab moves through them,
 * Enter picks. The language on screen is marked with aria-current.
 */
export function LocaleMenu({ id, current, onPick }: { id: string; current: Locale; onPick: (l: Locale) => void }) {
  return (
    <m.ul
      id={id}
      initial={{ opacity: 0, y: -4, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.97 }}
      transition={{ duration: 0.14 }}
      className="absolute right-0 top-full z-30 mt-2 w-48 origin-top-right overflow-hidden rounded-2xl border border-line bg-card p-1 shadow-lg"
    >
      {LOCALES.map((l) => {
        const selected = l === current;
        return (
          <li key={l}>
            <button
              type="button"
              aria-current={selected || undefined}
              onClick={() => onPick(l)}
              className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm transition-colors hover:bg-paper ${selected ? "font-medium" : "text-muted"}`}
            >
              {/* lang: a screen reader says "Українська" with Ukrainian pronunciation */}
              <span lang={l} className="flex-1">
                {LOCALE_LABELS[l]}
              </span>
              {selected && (
                <span aria-hidden className="text-accent">
                  ✓
                </span>
              )}
            </button>
          </li>
        );
      })}
    </m.ul>
  );
}
