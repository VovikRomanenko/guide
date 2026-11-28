type Props = { text: string; checked: boolean; onToggle: () => void };

export function CheckItem({ text, checked, onToggle }: Props) {
  return (
    <li>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={onToggle}
        className="flex min-h-9 w-full items-center gap-3 rounded-lg px-1 text-left transition hover:bg-line/40"
      >
        <span
          aria-hidden
          className={`flex size-5 shrink-0 items-center justify-center rounded-md border text-xs transition ${
            checked ? "border-accent bg-accent text-paper" : "border-muted/50"
          }`}
        >
          {checked && "✓"}
        </span>
        <span className={`leading-[1.4] ${checked ? "text-muted line-through" : ""}`}>{text}</span>
      </button>
    </li>
  );
}
