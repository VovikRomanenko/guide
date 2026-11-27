import { z } from "zod";
import { block } from "./base";

export const StepsBlock = block("steps", {
  title: z.string(),
  items: z.array(
    z.object({ title: z.string(), detail: z.string(), tip: z.string().nullable() }),
  ),
});

export const ChecklistBlock = block("checklist", {
  title: z.string(),
  items: z.array(z.string()),
});

export const TimelineBlock = block("timeline", {
  title: z.string(),
  items: z.array(
    z.object({ when: z.string(), what: z.string(), detail: z.string().nullable() }),
  ),
});
