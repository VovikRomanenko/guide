import type { BlockProps } from "../types";
import { Markdown } from "./Markdown";

type Tone = "tip" | "warning" | "danger";

const TONES: Record<Tone, { box: string; mark: string; icon: string }> = {
  tip: { box: "border-line bg-card", mark: "text-accent", icon: "✦" },
  warning: { box: "border-accent/30 bg-accent-soft", mark: "text-accent", icon: "!" },
  danger: { box: "border-danger/30 bg-danger-soft", mark: "text-danger", icon: "!" },
};

export function Callout({ block }: BlockProps<"callout">) {
  // While streaming, `tone` can be half-arrived ("war") — wait until it's a known tone, so the color never jumps.
  const tone = TONES[block.tone as Tone];
  if (!tone) return null;

  return (
    <aside className={`flex gap-3 rounded-2xl border p-4 ${tone.box}`}>
      <span aria-hidden className={`mt-0.5 w-4 shrink-0 text-center font-bold ${tone.mark}`}>
        {tone.icon}
      </span>
      <div className="min-w-0 text-[0.975rem] leading-relaxed">
        {block.title && <p className={`mb-1 font-semibold ${tone.mark}`}>{block.title}</p>}
        <Markdown>{block.text}</Markdown>
      </div>
    </aside>
  );
}
