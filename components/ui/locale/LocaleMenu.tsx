"use client";

import { motion } from "motion/react";
import { LOCALES, LOCALE_LABELS, type Locale } from "@/i18n/config";

export function LocaleMenu({ current, onPick }: { current: Locale; onPick: (l: Locale) => void }) {
  return (
    <motion.ul
      role="listbox"
      initial={{ opacity: 0, y: -4, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -4, scale: 0.97 }}
      transition={{ duration: 0.14 }}
      className="absolute right-0 top-full z-30 mt-2 w-48 origin-top-right overflow-hidden rounded-2xl border border-line bg-card p-1 shadow-lg"
    >
      {LOCALES.map((l) => {
        const selected = l === current;
        return (
          <li key={l} role="option" aria-selected={selected}>
            <button
              type="button"
              onClick={() => onPick(l)}
              className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm transition-colors hover:bg-paper ${selected ? "font-medium" : "text-muted"}`}
            >
              <span className="flex-1">{LOCALE_LABELS[l]}</span>
              {selected && <span className="text-accent">✓</span>}
            </button>
          </li>
        );
      })}
    </motion.ul>
  );
}
