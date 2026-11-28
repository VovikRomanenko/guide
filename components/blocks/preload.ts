import type { BlockType } from "@/lib/schemas";

/**
 * Heavy block code that is loaded lazily. Same specifiers as the lazy imports in the blocks,
 * so a preload fills exactly the chunk the block will ask for later.
 */
const LOADERS: Partial<Record<BlockType, () => Promise<unknown>>> = {
  diagram: () => import("mermaid"),
  chart: () => import("./data/chart/ChartCanvas"),
};

/**
 * Starts downloading the code for these block types, so it is ready when the block arrives
 * (instead of waiting for the block to finish streaming). Repeated calls are free.
 */
export function preloadBlocks(types: BlockType[]) {
  for (const type of types) void LOADERS[type]?.().catch(() => {});
}
