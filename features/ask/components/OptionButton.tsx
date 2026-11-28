import { Check } from "@/components/ui/icons/Check";

/** A big tap target on a white card. Multi-select shows a square box, single-select a circle. */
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
      className={`flex min-h-16 w-full items-center gap-3.5 rounded-[20px] border-[1.5px] bg-card px-5 py-3.5 text-left text-[16px] transition active:scale-[0.99] ${
        selected ? "border-accent" : "border-transparent hover:border-line"
      }`}
    >
      <Marker multi={multi} selected={selected} />
      <span className="flex-1">{label}</span>
    </button>
  );
}

/** The circle / box in front of an option; also used by "Something else…". */
export function Marker({ multi = false, selected = false }: { multi?: boolean; selected?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex size-6 shrink-0 items-center justify-center border-[1.5px] transition-colors ${multi ? "rounded-lg" : "rounded-full"} ${
        selected ? "border-accent bg-accent text-white" : "border-line"
      }`}
    >
      {selected && (multi ? <Check width={14} height={14} /> : <span className="size-2 rounded-full bg-white" />)}
    </span>
  );
}
