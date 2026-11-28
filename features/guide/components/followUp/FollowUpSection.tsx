"use client";

import { useGuide } from "../../store/GuideStoreProvider";
import { selectHasFollowUp, selectStatus } from "../../store/selectors";
import { AskButton } from "./AskButton";
import { FollowUpAnswer } from "./FollowUpAnswer";

/**
 * Under the article: the answer once a question is asked (also while the guide is being translated),
 * otherwise — under a finished article — the button to ask it. One question per guide.
 */
export function FollowUpSection() {
  const asked = useGuide(selectHasFollowUp);
  const done = useGuide(selectStatus) === "done";

  if (asked) return <FollowUpAnswer />;
  return done ? <AskButton /> : null;
}
