/** A big tap target. Multi-select shows a square box, single-select a circle. */
export function OptionButton({
  label,
  selected,
  multi,
  onClick,
}: {
  label: string;
  selected: boolean;
  multi: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onClick}
      className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[16px] transition active:scale-[0.99] ${
        selected ? "border-ink bg-ink text-paper" : "border-line bg-card hover:bg-paper"
      }`}
    >
      <span
        aria-hidden
        className={`flex size-5 shrink-0 items-center justify-center border text-[11px] ${multi ? "rounded-md" : "rounded-full"} ${
          selected ? "border-paper bg-paper text-ink" : "border-line"
        }`}
      >
        {selected && "✓"}
      </span>
      <span className="flex-1">{label}</span>
    </button>
  );
}
