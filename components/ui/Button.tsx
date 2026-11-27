import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost";

const STYLES: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:opacity-90 disabled:opacity-40",
  ghost: "text-muted hover:text-ink",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition active:scale-[0.98] ${STYLES[variant]} ${className}`}
      {...props}
    />
  );
}
