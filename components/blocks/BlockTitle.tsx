/** Title shared by blocks that have one (steps, checklist, timeline, table…). */
export function BlockTitle({ children }: { children?: string }) {
  if (!children) return null;
  return <h3 className="mb-3 font-serif text-xl font-semibold leading-snug tracking-tight">{children}</h3>;
}
