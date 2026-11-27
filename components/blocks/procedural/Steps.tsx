import type { BlockProps } from "../types";
import { BlockTitle } from "../BlockTitle";
import { listOf } from "../listOf";

/** Numbered steps on a vertical rail. */
export function Steps({ block }: BlockProps<"steps">) {
  const items = listOf(block.items);

  return (
    <div>
      <BlockTitle>{block.title}</BlockTitle>
      <ol className="relative">
        {items.map((step, i) => (
          <li key={i} className="group relative flex gap-4 pb-6 last:pb-0">
            {/* rail between numbers */}
            <span aria-hidden className="absolute bottom-0 left-4 top-9 w-px bg-line group-last:hidden" />
            <span className="z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-paper">
              {i + 1}
            </span>
            <div className="min-w-0 pt-1">
              <p className="font-semibold leading-snug">{step.title}</p>
              {step.detail && <p className="mt-1 leading-relaxed text-ink/85">{step.detail}</p>}
              {step.tip && <p className="mt-2 rounded-xl bg-accent-soft px-3 py-2 text-sm">{step.tip}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
