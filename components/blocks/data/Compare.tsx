import type { BlockProps } from "../types";
import { BlockTitle } from "../BlockTitle";
import { listOf } from "../listOf";
import { CompareOption } from "./CompareOption";

/** Two or three choices side by side (stacked on phones). */
export function Compare({ block }: BlockProps<"compare">) {
  const options = listOf(block.options);

  return (
    <div>
      <BlockTitle>{block.title}</BlockTitle>
      <div className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
        {options.map((option, i) => (
          <CompareOption key={i} option={option} />
        ))}
      </div>
    </div>
  );
}
