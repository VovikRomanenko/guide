"use client";

import dynamic from "next/dynamic";
import type { BlockOf } from "@/lib/schemas";
import { Skeleton } from "@/components/ui/Skeleton";
import type { BlockProps } from "../../types";
import { BlockTitle } from "../../BlockTitle";

const ChartCanvas = dynamic(() => import("./ChartCanvas"), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

/** Drawn once the block has fully arrived — redrawing on every streamed point is just flicker. */
export function Chart({ block, complete }: BlockProps<"chart">) {
  const ready = complete && block.kind && block.series?.length;

  return (
    <figure>
      <BlockTitle>{block.title}</BlockTitle>
      {ready ? <ChartCanvas {...(block as BlockOf<"chart">)} /> : <ChartSkeleton />}
      {block.note && <figcaption className="mt-2 text-sm leading-relaxed text-muted">{block.note}</figcaption>}
    </figure>
  );
}

function ChartSkeleton() {
  return <Skeleton className="h-64 w-full rounded-2xl sm:h-72" />;
}
