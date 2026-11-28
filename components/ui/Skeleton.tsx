/** rounded-lg unless the caller sets its own radius — two rounded-* classes would fight over it. */
export function Skeleton({ className = "" }: { className?: string }) {
  const radius = /(^|\s)rounded-/.test(className) ? "" : "rounded-lg";
  return <div aria-hidden className={`shimmer ${radius} ${className}`} />;
}

/** A few lines of fake text. */
export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2.5" aria-hidden>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={`h-4 ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}
