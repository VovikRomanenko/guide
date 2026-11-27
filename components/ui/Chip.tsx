import type { ButtonHTMLAttributes } from "react";

export function Chip({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`min-h-10 rounded-full border border-line bg-card px-4 text-sm text-ink transition hover:border-ink active:scale-[0.97] ${className}`}
      {...props}
    />
  );
}
