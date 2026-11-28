"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AskForm } from "./AskForm";
import { ExampleChips } from "./ExampleChips";

/** The input with its examples. Owns the typed text, so typing re-renders only this part of the page. */
export function AskBox({ initial = "" }: { initial?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(initial);

  // `?q=` has done its job once the input holds the text: drop it so the URL stays clean (no reload, no history entry).
  useEffect(() => {
    if (initial) window.history.replaceState(null, "", window.location.pathname);
  }, [initial]);

  const start = (request: string) => router.push(`/ask?q=${encodeURIComponent(request)}`);

  return (
    <>
      <AskForm value={value} onChange={setValue} onSubmit={start} />
      <ExampleChips onPick={setValue} />
    </>
  );
}
