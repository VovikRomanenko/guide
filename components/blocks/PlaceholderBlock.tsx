import type { BlockProps } from "./types";

/**
 * Fallback for a block type without a component in the registry.
 * In development it shows the raw block to make the gap obvious; in production readers see nothing.
 */
export function PlaceholderBlock({ block }: BlockProps) {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="rounded-2xl border border-dashed border-line p-4">
      <p className="mb-2 font-mono text-xs uppercase tracking-wide text-accent">{block.type}</p>
      <pre className="whitespace-pre-wrap break-words font-mono text-xs text-muted">
        {JSON.stringify({ ...block, type: undefined }, null, 2)}
      </pre>
    </div>
  );
}
