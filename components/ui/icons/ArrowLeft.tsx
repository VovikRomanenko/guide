import type { SVGProps } from "react";

/** ← . Takes the text color (`currentColor`); decorative — the button's label says the action. */
export function ArrowLeft(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M20 12H4M10 18l-6-6 6-6" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
