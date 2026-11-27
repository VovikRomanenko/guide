import type { BlockProps } from "../types";
import { listOf } from "../listOf";

/** 2–4 big figures that sum up the situation. */
export function KeyNumbers({ block }: BlockProps<"keyNumbers">) {
  const items = listOf(block.items);

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col-reverse rounded-2xl border border-line bg-card p-4">
          <dt className="mt-1 text-sm leading-snug text-muted">{item.label}</dt>
          <dd className="font-serif text-2xl font-semibold leading-tight tracking-tight text-accent sm:text-3xl">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
