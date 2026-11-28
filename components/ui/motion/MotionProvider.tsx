"use client";

import { LazyMotion } from "motion/react";

const loadFeatures = () => import("./features").then((mod) => mod.default);

/**
 * Animation code loads after the page, in its own chunk; components use the small `m.*`
 * from "motion/react-m". `strict` throws if a full `motion.*` sneaks back in.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
