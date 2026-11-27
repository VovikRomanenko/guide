import { z } from "zod";
import { CalloutBlock, ProseBlock } from "./text";
import { ChecklistBlock, StepsBlock, TimelineBlock } from "./procedural";
import { ChartBlock, CompareBlock, KeyNumbersBlock, TableBlock } from "./data";
import { DiagramBlock, ImageBlock } from "./visual";

/** Catalog of blocks. The model picks the types; our code renders them. */
export const BLOCKS = {
  prose: ProseBlock,
  callout: CalloutBlock,
  steps: StepsBlock,
  checklist: ChecklistBlock,
  timeline: TimelineBlock,
  table: TableBlock,
  chart: ChartBlock,
  keyNumbers: KeyNumbersBlock,
  compare: CompareBlock,
  diagram: DiagramBlock,
  image: ImageBlock,
} as const;

export const BlockSchema = z.union(Object.values(BLOCKS));

export type Block = z.infer<typeof BlockSchema>;
export type BlockType = keyof typeof BLOCKS;
export type BlockOf<T extends BlockType> = Extract<Block, { type: T }>;

export const BLOCK_TYPES = Object.keys(BLOCKS) as BlockType[];
