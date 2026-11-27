import Link from "next/link";
import type { ReactNode } from "react";

/** Sticky bar: back link on the left, anything on the right, optional progress line. */
export function TopBar({
  backHref = "/",
  title,
  right,
  progress,
}: {
  backHref?: string;
  title?: string;
  right?: ReactNode;
  progress?: number;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-paper/85 backdrop-blur pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-14 max-w-[680px] items-center gap-3 px-4">
        <Link href={backHref} aria-label="Back" className="-ml-2 flex size-10 items-center justify-center rounded-full text-xl hover:bg-line/50">
          ←
        </Link>
        <p className="flex-1 truncate text-sm font-medium">{title}</p>
        {right}
      </div>
      {progress !== undefined && (
        <div className="h-0.5 bg-accent transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      )}
    </header>
  );
}
