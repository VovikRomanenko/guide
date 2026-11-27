"use client";

import { Skeleton } from "@/components/ui/Skeleton";
import type { BlockProps } from "../../types";
import { BlockTitle } from "../../BlockTitle";
import { useMermaid } from "./useMermaid";

/**
 * Drawn once the block has fully arrived (half a mermaid source doesn't parse).
 * If the model's mermaid is invalid, only the title and caption remain.
 */
export function Diagram({ block, complete }: BlockProps<"diagram">) {
  const { svg, failed } = useMermaid(complete ? block.mermaid : undefined);

  return (
    <figure>
      <BlockTitle>{block.title}</BlockTitle>
      {!failed &&
        (svg ? (
          <div
            className="overflow-x-auto rounded-2xl border border-line bg-card p-4 [&_svg]:mx-auto [&_svg]:h-auto"
            // Mermaid output, sanitized by its securityLevel "strict".
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <Skeleton className="h-48 w-full rounded-2xl" />
        ))}
      {block.caption && <figcaption className="mt-2 text-sm leading-relaxed text-muted">{block.caption}</figcaption>}
    </figure>
  );
}
