import { z } from "zod";

/**
 * Every block = a `type` literal + its own fields.
 * Keep block schemas light: no optional fields (use `.nullable()`), no per-block extras —
 * providers compile the whole union into a grammar, and it has a size limit.
 */
export const block = <T extends string, S extends z.ZodRawShape>(type: T, shape: S) =>
  z.object({ type: z.literal(type), ...shape });
