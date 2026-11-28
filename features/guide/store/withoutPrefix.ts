import type { BlockIdPrefix } from "../blockId";

/** Drops the entries of one stream's blocks ("q3"…) from a map keyed by block id. */
export function withoutPrefix<T>(byBlock: Record<string, T>, prefix: BlockIdPrefix): Record<string, T> {
  return Object.fromEntries(Object.entries(byBlock).filter(([id]) => !id.startsWith(prefix)));
}
