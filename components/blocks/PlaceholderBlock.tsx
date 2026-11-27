import type { BlockProps } from "./types";

/** TEMP: shown for block types that don't have a real component yet. */
export function PlaceholderBlock({ block }: BlockProps) {
  return (
    <div className="rounded-2xl border border-dashed border-line p-4">
      <p className="mb-2 font-mono text-xs uppercase tracking-wide text-accent">{block.type}</p>
      <pre className="whitespace-pre-wrap break-words font-mono text-xs text-muted">
        {JSON.stringify({ ...block, type: undefined }, null, 2)}
      </pre>
    </div>
  );
}
