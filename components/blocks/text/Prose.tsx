import type { BlockProps } from "../types";
import { Markdown } from "./Markdown";

export function Prose({ block }: BlockProps<"prose">) {
  return (
    <div className="text-[1.125rem] leading-[1.7] max-sm:leading-[1.5]">
      <Markdown>{block.md}</Markdown>
    </div>
  );
}
