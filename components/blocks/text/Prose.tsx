import type { BlockProps } from "../types";
import { Markdown } from "./Markdown";

export function Prose({ block }: BlockProps<"prose">) {
  return (
    <div className="font-serif text-[1.125rem] leading-[1.7]">
      <Markdown>{block.md}</Markdown>
    </div>
  );
}
