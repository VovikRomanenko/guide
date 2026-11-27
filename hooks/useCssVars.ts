"use client";

import { useEffect, useState } from "react";

/**
 * Current values of our CSS color tokens, for libraries that need real colors
 * (recharts, mermaid). Re-reads when the system switches light/dark.
 * Pass module-level constants — they are effect dependencies.
 */
export function useCssVars<K extends string>(fallback: Record<K, string>): Record<K, string> {
  const [values, setValues] = useState(fallback);

  useEffect(() => {
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const read = () => {
      const style = getComputedStyle(document.documentElement);
      const next = { ...fallback };
      for (const name of Object.keys(fallback) as K[]) {
        next[name] = style.getPropertyValue(`--${name}`).trim() || fallback[name];
      }
      setValues(next);
    };
    read();
    dark.addEventListener("change", read);
    return () => dark.removeEventListener("change", read);
  }, [fallback]);

  return values;
}
