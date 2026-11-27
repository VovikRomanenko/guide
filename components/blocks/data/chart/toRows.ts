import type { BlockOf } from "@/lib/schemas";

type Series = BlockOf<"chart">["series"];
export type ChartRow = { x: string } & Record<string, number | string>;

/** Series → recharts rows: one row per x, one key per series ("s0", "s1"…). X order = first appearance. */
export function toRows(series: Series): ChartRow[] {
  const rows = new Map<string, ChartRow>();
  series.forEach((s, i) => {
    for (const p of s.points) {
      const row = rows.get(p.x) ?? { x: p.x };
      row[`s${i}`] = p.y;
      rows.set(p.x, row);
    }
  });
  return [...rows.values()];
}
