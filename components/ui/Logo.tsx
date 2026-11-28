import Link from "next/link";
import { BRAND } from "@/lib/brand";

/** A book on an accent tile, then the name. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
      <span className="flex size-8 items-center justify-center rounded-[10px] bg-accent">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
          <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
        </svg>
      </span>
      {BRAND}
    </Link>
  );
}
