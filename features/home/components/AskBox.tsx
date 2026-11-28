"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AskForm } from "./AskForm";
import { ExampleChips } from "./ExampleChips";

/** The input with its examples. Owns the typed text, so typing re-renders only this part of the page. */
export function AskBox() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const start = (request: string) => router.push(`/ask?q=${encodeURIComponent(request)}`);

  return (
    <>
      <AskForm value={value} onChange={setValue} onSubmit={start} />
      <ExampleChips onPick={setValue} />
    </>
  );
}
