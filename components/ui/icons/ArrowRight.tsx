import type { SVGProps } from "react";

/** → . Takes the text color (`currentColor`), so it fits any button; decorative — the label says the action. */
export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="11" viewBox="0 0 14 11" fill="none" aria-hidden="true" {...props}>
      <path
        d="M0.899902 5.39999H12.1499M7.6499 9.89999L12.1499 5.39999L7.6499 0.899994"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
