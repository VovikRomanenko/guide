import { useCallback, useEffect, useState } from "react";
import type { Questions } from "@/lib/schemas";
import { fetchQuestions } from "@/lib/api/questions";

type State =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; data: Questions };

/** Loads clarifying questions for a request; `retry` re-runs after an error. */
export function useQuestions(request: string) {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      ctrl.abort();
    }, 20_000);

    fetchQuestions(request, ctrl.signal)
      .then((data) => setState({ status: "ready", data }))
      .catch(() => {
        // Aborted because we left the page → stay quiet. Timeout or network → show error.
        if (timedOut || !ctrl.signal.aborted) setState({ status: "error" });
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      clearTimeout(timeout);
      ctrl.abort();
    };
  }, [request, attempt]);

  const retry = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((a) => a + 1);
  }, []);

  return { state, retry };
}
