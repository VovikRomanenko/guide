import { createElement } from "react";
import type { BlockType } from "@/lib/schemas";
import { blockComponent } from "./registry";
import type { BlockProps } from "./types";

/** Picks the component for a block type from the registry. */
export function BlockRenderer(props: BlockProps) {
  return createElement(blockComponent(props.block.type as BlockType), props);
}
