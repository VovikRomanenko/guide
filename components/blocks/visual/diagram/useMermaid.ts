"use client";

import { useEffect, useState } from "react";
import { renderMermaid } from "./renderMermaid";

type Result = { source: string; svg?: string; failed?: boolean };

/** Renders mermaid source to SVG. Pass `undefined` until the source is final. */
export function useMermaid(source: string | undefined) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!source) return;
    let alive = true;
    renderMermaid(source)
      .then((svg) => alive && setResult({ source, svg }))
      .catch(() => alive && setResult({ source, failed: true }));
    return () => {
      alive = false;
    };
  }, [source]);

  // A result for an older source is ignored rather than reset in the effect.
  const current = result?.source === source ? result : null;
  return { svg: current?.svg, failed: current?.failed ?? false };
}
