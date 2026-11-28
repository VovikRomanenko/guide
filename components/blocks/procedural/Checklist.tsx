"use client";

import { useState } from "react";
import type { BlockProps } from "../types";
import { BlockTitle } from "../BlockTitle";
import { listOf } from "../listOf";
import { CheckItem } from "./CheckItem";

/** Tickable list — ticks live only on screen, nothing is saved. */
export function Checklist({ block }: BlockProps<"checklist">) {
  const items = listOf(block.items);
  const [done, setDone] = useState<Set<number>>(new Set());

  const toggle = (i: number) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <BlockTitle>{block.title}</BlockTitle>
      <ul className="flex flex-col gap-1">
        {items.map((text, i) => (
          <CheckItem key={i} text={text} checked={done.has(i)} onToggle={() => toggle(i)} />
        ))}
      </ul>
    </div>
  );
}
