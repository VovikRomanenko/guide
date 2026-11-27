import type { BlockType } from "@/lib/schemas";
import type { BlockComponent } from "./types";
import { PlaceholderBlock } from "./PlaceholderBlock";
import { Prose } from "./text/Prose";
import { Callout } from "./text/Callout";
import { Steps } from "./procedural/Steps";
import { Checklist } from "./procedural/Checklist";
import { Timeline } from "./procedural/Timeline";
import { Table } from "./data/Table";
import { KeyNumbers } from "./data/KeyNumbers";
import { Compare } from "./data/Compare";
import { Chart } from "./data/chart/Chart";
import { Diagram } from "./visual/diagram/Diagram";
import { Image } from "./visual/Image";

/**
 * type → component. A new block type = its schema + one line here.
 * Types without an entry fall back to the placeholder.
 */
const REGISTRY: Partial<{ [T in BlockType]: BlockComponent<T> }> = {
  prose: Prose,
  callout: Callout,
  steps: Steps,
  checklist: Checklist,
  timeline: Timeline,
  table: Table,
  keyNumbers: KeyNumbers,
  compare: Compare,
  chart: Chart,
  diagram: Diagram,
  image: Image,
};

export function blockComponent(type: BlockType): BlockComponent {
  return (REGISTRY[type] as BlockComponent | undefined) ?? PlaceholderBlock;
}
