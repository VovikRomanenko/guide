"use client";

import { useEffect, useState } from "react";
import { useCssVars } from "@/hooks/useCssVars";
import { renderMermaid, type DiagramColors } from "./renderMermaid";

const TOKENS: DiagramColors = { card: "#ffffff", ink: "#1f1b16", muted: "#6b6257", accent: "#c2410c", line: "#e8dfd2" };

type Result = { source: string; svg?: string; failed?: boolean };

/** Renders mermaid source to SVG. Pass `undefined` until the source is final. */
export function useMermaid(source: string | undefined) {
  const colors = useCssVars(TOKENS);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!source) return;
    let alive = true;
    renderMermaid(source, colors)
      .then((svg) => alive && setResult({ source, svg }))
      .catch(() => alive && setResult({ source, failed: true }));
    return () => {
      alive = false;
    };
  }, [source, colors]);

  // A result for an older source is ignored rather than reset in the effect.
  const current = result?.source === source ? result : null;
  return { svg: current?.svg, failed: current?.failed ?? false };
}
