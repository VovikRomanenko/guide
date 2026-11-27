import { z } from "zod";
import { block } from "./base";

export const ProseBlock = block("prose", {
  md: z.string().describe("markdown; may start a new section with a '## ' heading"),
});

export const CalloutBlock = block("callout", {
  tone: z.enum(["tip", "warning", "danger"]),
  title: z.string(),
  text: z.string(),
});
