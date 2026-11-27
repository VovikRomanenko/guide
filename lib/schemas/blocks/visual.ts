import { z } from "zod";
import { block } from "./base";

export const DiagramBlock = block("diagram", {
  title: z.string(),
  mermaid: z.string().describe("valid mermaid flowchart source, short labels"),
  caption: z.string().nullable(),
});

export const ImageBlock = block("image", {
  prompt: z.string().describe("detailed prompt for the illustrator; no text in the picture"),
  alt: z.string(),
  caption: z.string(),
});
