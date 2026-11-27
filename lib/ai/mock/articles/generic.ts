import type { Article } from "@/lib/schemas";
import type { Answer } from "@/lib/types";
import { answerOf } from "../answers";

export function genericArticle(request: string, answers: Answer[]): Article {
  const level = answerOf(answers, "level") || "Complete beginner";
  const time = answerOf(answers, "time") || "A weekend";

  return {
    title: `A ${level.toLowerCase()}'s guide: ${request}`,
    tldr: `A plan sized for "${time.toLowerCase()}". (Mock article — connect a model to get the real thing.)`,
    readingMinutes: 3,
    personalization: [`Level: ${level}`, `Time: ${time}`],
    safety: { level: "none", title: "", actions: [] },
    blocks: [
      { type: "prose", md: `This is a **mock** article for _“${request}”_. It shows how every block type renders while API keys are not connected yet.` },
      {
        type: "timeline",
        title: "Your plan",
        items: [
          { when: "First 15 min", what: "Get the big picture", detail: "Skim this guide end to end." },
          { when: "Next hour", what: "Try the smallest version", detail: "Do one thing, badly. That's fine." },
          { when: "Later", what: "Repeat and refine", detail: null },
        ],
      },
      {
        type: "chart",
        kind: "bar",
        title: "Where beginners spend time",
        xLabel: "Activity",
        yLabel: "%",
        series: [{ name: "Time", points: [{ x: "Reading", y: 40 }, { x: "Doing", y: 35 }, { x: "Fixing", y: 25 }] }],
        note: null,
      },
      { type: "callout", tone: "tip", title: "Tip", text: "Doing beats reading. Start before you feel ready." },
    ],
  };
}
