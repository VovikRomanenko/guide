"use client";

import { listOf } from "@/components/blocks/listOf";
import { useGuide } from "../../store/GuideStoreProvider";
import { selectSafety } from "../../store/selectors";

type Level = "caution" | "stop";

const STYLES: Record<Level, { box: string; title: string; marker: string }> = {
  stop: { box: "border-2 border-danger bg-danger-soft", title: "text-danger text-lg", marker: "bg-danger text-paper" },
  caution: { box: "border border-accent/30 bg-accent-soft/60", title: "text-ink", marker: "bg-accent text-paper" },
};

/**
 * Renders only for the given level, so the header can place "stop" first and "caution" later.
 * "stop" actions are numbered: they are what to do right now, in order.
 */
export function SafetyCard({ level }: { level: Level }) {
  const safety = useGuide(selectSafety);
  if (safety?.level !== level || !safety.title) return null;

  const s = STYLES[level];
  const actions = listOf(safety.actions);

  return (
    <aside role={level === "stop" ? "alert" : "note"} className={`rounded-2xl p-4 ${s.box}`}>
      <p className={`font-semibold leading-snug ${s.title}`}>{safety.title}</p>
      {actions.length > 0 && (
        <ol className="mt-3 space-y-2">
          {actions.map((action, i) => (
            <li key={i} className="flex gap-3 leading-snug">
              {/* The marker is centered on the first text line (1lh tall), so it lines up the same on every item. */}
              <span className="flex h-[1lh] shrink-0 items-center">
                <span className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${s.marker}`}>
                  {i + 1}
                </span>
              </span>
              <span>{action}</span>
            </li>
          ))}
        </ol>
      )}
    </aside>
  );
}
