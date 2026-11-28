import type { SVGProps } from "react";

/** A page with lines. Takes the text color (`currentColor`); decorative — the text next to it says what it is. */
export function DocumentIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="17" height="22" viewBox="0 0 17 22" fill="none" aria-hidden="true" {...props}>
      <path
        d="M11.7334 0.899994V6.31666H16.0667M4.15002 10.65H12.8167M4.15002 14.9833H9.56669M0.900024 0.899994H12.8167L16.0667 4.14999V20.4H0.900024V0.899994Z"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
