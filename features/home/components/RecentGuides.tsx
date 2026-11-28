"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useRecentGuides } from "../hooks/useRecentGuides";
import { RecentGuideItem } from "./RecentGuideItem";

/** Fast start, long soft landing — no hard stop at the end. */
const EASE = [0.32, 0.72, 0, 1] as const;

/** Seconds to unfold: a longer list takes longer, so every list moves at a similar, calm pace. 1 → 0.5s, 5 → 0.9s, 10+ → 1.2s. */
const unfoldDuration = (count: number) => Math.min(0.4 + count * 0.1, 1.2);

/** Height of the folded row — kept free while the guides load, so nothing jumps. */
const ROW = "h-10";

/** Guides saved on this device, folded away until tapped. Its place is kept free while loading and when there are none. */
export function RecentGuides() {
  const t = useTranslations("home");
  const guides = useRecentGuides();
  const [open, setOpen] = useState(false);
  const listId = useId();

  if (!guides?.length) return <div aria-hidden="true" className={ROW} />;
  const duration = unfoldDuration(guides.length);

  return (
    // Fades into the place kept for it.
    <m.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
          className={`group flex ${ROW} w-full items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-muted transition hover:text-ink`}
        >
          {t("recent")}
          <span className="ml-auto flex size-10 items-center justify-center rounded-xl bg-accent-soft text-ink transition-colors group-hover:bg-line">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              style={{ transitionDuration: `${duration}s` }}
              className={`size-5 transition-transform ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </button>
      </h2>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={listId}
            initial={{ height: 0 }}
            animate={{ height: "auto", transition: { duration, ease: EASE } }}
            // Folding back is quicker: the person has already decided.
            exit={{ height: 0, transition: { duration: duration * 0.7, ease: EASE } }}
            // Clip the list while its height animates.
            className="overflow-hidden"
          >
            {/* The list drifts in a little behind the height, so it reads as one soft motion. */}
            <m.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: duration * 0.8, delay: 0.08, ease: EASE } }}
              exit={{ opacity: 0, y: -8, transition: { duration: duration * 0.4, ease: EASE } }}
              className="mt-3 divide-y divide-line border-t border-line"
            >
              {guides.map((guide) => (
                <RecentGuideItem key={guide.id} guide={guide} />
              ))}
            </m.ul>
          </m.div>
        )}
      </AnimatePresence>
    </m.section>
  );
}
