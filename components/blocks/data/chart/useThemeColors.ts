"use client";

import { useCssVars } from "@/hooks/useCssVars";

const TOKENS = { accent: "#c2410c", ink: "#1f1b16", muted: "#6b6257" };

/** Series colors, in order: accent, ink, muted. */
export function useThemeColors() {
  const { accent, ink, muted } = useCssVars(TOKENS);
  return [accent, ink, muted];
}
