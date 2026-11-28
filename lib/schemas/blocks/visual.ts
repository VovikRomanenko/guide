import { z } from "zod";
import { block } from "./base";

export const DiagramBlock = block("diagram", {
  title: z.string(),
  // An unquoted label with parentheses — `A[Wheel (spare)]` — is the usual reason the model's
  // diagram fails to parse and disappears. Quoted labels accept any text.
  mermaid: z
    .string()
    .describe(
      'valid mermaid source: starts with "flowchart TD"; short labels, EVERY label in double quotes — ' +
        'nodes A["Label (any text)"], decisions B{"Question?"}, arrows A -->|"label"| B; ' +
        "simple node ids (A, B, C); at most 10 nodes",
    ),
  caption: z.string().nullable(),
});

export const ImageBlock = block("image", {
  prompt: z.string().describe("detailed prompt for the illustrator; no text in the picture"),
  alt: z.string(),
  caption: z.string(),
});
