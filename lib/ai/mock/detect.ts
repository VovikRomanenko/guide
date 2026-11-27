export type MockTopic = "tire" | "mortgage" | "generic";

/** Picks which canned scenario to play based on the request text. */
export function detectTopic(request: string): MockTopic {
  const r = request.toLowerCase();
  if (/tire|tyre|wheel|колес|шин/.test(r)) return "tire";
  if (/mortgage|loan|іпотек|кредит/.test(r)) return "mortgage";
  return "generic";
}
