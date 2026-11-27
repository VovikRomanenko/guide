import type { BlockOf } from "@/lib/schemas";
import type { DeepPartial } from "@/lib/types";
import { listOf } from "../listOf";

type Option = DeepPartial<BlockOf<"compare">["options"][number]>;

export function CompareOption({ option }: { option: Option }) {
  return (
    <section className="flex flex-col rounded-2xl border border-line bg-card p-4">
      <h4 className="font-serif text-lg font-semibold leading-snug">{option.name}</h4>
      {option.verdict && <p className="mt-1 text-sm text-accent">{option.verdict}</p>}
      <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-snug">
        {listOf(option.pros).map((t, i) => (
          <Point key={`p${i}`} sign="+" text={t} className="text-accent" />
        ))}
        {listOf(option.cons).map((t, i) => (
          <Point key={`c${i}`} sign="−" text={t} className="text-muted" />
        ))}
      </ul>
    </section>
  );
}

function Point({ sign, text, className }: { sign: string; text: string; className: string }) {
  return (
    <li className="flex gap-2">
      <span aria-hidden className={`w-3 shrink-0 font-bold ${className}`}>
        {sign}
      </span>
      <span>{text}</span>
    </li>
  );
}
