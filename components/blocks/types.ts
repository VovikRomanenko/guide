import type { ComponentType } from "react";
import type { BlockOf, BlockType } from "@/lib/schemas";
import type { DeepPartial } from "@/lib/types";

/**
 * Every block component gets the same props.
 * `block` may be incomplete while streaming; `complete` says it has fully arrived.
 */
export type BlockProps<T extends BlockType = BlockType> = {
  id: string;
  block: DeepPartial<BlockOf<T>>;
  complete: boolean;
  /** Generated picture for image blocks. Blocks stay store-agnostic: the frame passes it in. */
  image?: BlockImage;
};

export type BlockImage = { src?: string; failed: boolean };

export type BlockComponent<T extends BlockType = BlockType> = ComponentType<BlockProps<T>>;
