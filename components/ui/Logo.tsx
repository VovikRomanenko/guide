import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Logo() {
  return (
    <Link href="/" className="font-serif text-lg font-semibold tracking-tight">
      {BRAND}
    </Link>
  );
}
