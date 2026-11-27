import type { BlockProps } from "../types";
import { BlockTitle } from "../BlockTitle";
import { listOf } from "../listOf";

/** "When → what" plan on a dotted vertical line. */
export function Timeline({ block }: BlockProps<"timeline">) {
  const items = listOf(block.items);

  return (
    <div>
      <BlockTitle>{block.title}</BlockTitle>
      <ol className="border-l-2 border-dotted border-line pl-5">
        {items.map((item, i) => (
          <li key={i} className="relative pb-5 last:pb-0">
            <span aria-hidden className="absolute -left-[1.6rem] top-1.5 size-3 rounded-full border-2 border-paper bg-accent" />
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">{item.when}</p>
            <p className="mt-0.5 font-semibold leading-snug">{item.what}</p>
            {item.detail && <p className="mt-1 leading-relaxed text-ink/85">{item.detail}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
