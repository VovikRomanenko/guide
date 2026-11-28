/**
 * useObject re-parses the whole stream on every chunk → every block is a new object.
 * Blocks before the last one are finished, so keep their old references: BlockFrame selectors
 * then return the same value and finished blocks don't re-render while the stream continues.
 */
export function keepFinished<T>(prev: T[] | undefined, next: T[]): T[] {
  const old = prev ?? [];
  return next.map((b, i) => (i < old.length - 1 ? (old[i] ?? b) : b));
}
