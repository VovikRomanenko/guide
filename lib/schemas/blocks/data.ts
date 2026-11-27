import { z } from "zod";
import { block } from "./base";

export const TableBlock = block("table", {
  caption: z.string(),
  columns: z.array(z.string()),
  rows: z.array(z.array(z.string())),
});

export const ChartBlock = block("chart", {
  kind: z.enum(["line", "bar", "area"]),
  title: z.string(),
  xLabel: z.string(),
  yLabel: z.string(),
  series: z.array(
    z.object({
      name: z.string(),
      points: z.array(z.object({ x: z.string(), y: z.number() })),
    }),
  ),
  note: z.string().nullable().describe("what to notice in this chart"),
});

export const KeyNumbersBlock = block("keyNumbers", {
  items: z
    .array(z.object({ value: z.string(), label: z.string() }))
    .describe("2-4 big numbers that sum up the situation"),
});

export const CompareBlock = block("compare", {
  title: z.string(),
  options: z.array(
    z.object({
      name: z.string(),
      verdict: z.string().nullable().describe("one line: who it suits"),
      pros: z.array(z.string()),
      cons: z.array(z.string()),
    }),
  ),
});
