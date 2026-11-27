/** Items of a streaming array: the array may be missing and contain holes. */
export function listOf<T>(items?: (T | undefined)[]): T[] {
  return (items ?? []).filter((x): x is T => x != null);
}
