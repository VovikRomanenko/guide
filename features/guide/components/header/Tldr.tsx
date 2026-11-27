"use client";

import { useGuide } from "../../store/GuideStoreProvider";
import { selectTldr } from "../../store/selectors";

/** The answer in two sentences — what a friend would say first. */
export function Tldr() {
  const tldr = useGuide(selectTldr);
  if (!tldr) return null;

  return <p className="border-l-4 border-accent pl-4 font-serif text-xl leading-relaxed sm:text-[1.375rem]">{tldr}</p>;
}
