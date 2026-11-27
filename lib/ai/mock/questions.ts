import type { BlockType, Questions } from "@/lib/schemas";
import { detectTopic } from "./detect";

const BY_TOPIC: Record<ReturnType<typeof detectTopic>, Questions["questions"]> = {
  tire: [
    {
      id: "location",
      text: "Where is the car right now?",
      hint: "Safety comes first — this changes everything.",
      options: ["At home / in a parking lot", "On a quiet street", "On a motorway shoulder", "Not now — preparing ahead"],
      multi: false,
    },
    {
      id: "tools",
      text: "What do you have in the car?",
      options: ["Spare wheel", "Jack", "Wheel wrench", "Locking wheel nut key", "Not sure"],
      multi: true,
    },
    {
      id: "car",
      text: "What car is it?",
      hint: "Jack points and nut torque differ by car.",
      options: ["Small hatchback", "Sedan", "SUV / crossover", "Van"],
      multi: false,
    },
    {
      id: "level",
      text: "Have you done anything like this before?",
      options: ["Never touched a jack", "Watched someone do it", "Done it once or twice"],
      multi: false,
    },
  ],
  mortgage: [
    {
      id: "reason",
      text: "Why are you looking into mortgages?",
      options: ["Buying my first home soon", "Just curious", "Comparing offers", "Thinking of refinancing"],
      multi: false,
    },
    {
      id: "numbers",
      text: "Roughly what price range are you thinking about?",
      options: ["Under $200k", "$200k–$400k", "$400k–$700k", "Not sure yet"],
      multi: false,
    },
    {
      id: "level",
      text: "How familiar are terms like APR or amortization?",
      options: ["Totally new to me", "Heard them, fuzzy", "I know the basics"],
      multi: false,
    },
  ],
  generic: [
    {
      id: "reason",
      text: "What's this for?",
      options: ["I need it today", "A project this month", "Just curious"],
      multi: false,
    },
    {
      id: "level",
      text: "Where are you starting from?",
      options: ["Complete beginner", "Know a little", "Fairly experienced"],
      multi: false,
    },
    {
      id: "time",
      text: "How much time do you have?",
      options: ["Under an hour", "A weekend", "No rush"],
      multi: false,
    },
  ],
};

const PLANS: Record<ReturnType<typeof detectTopic>, BlockType[]> = {
  tire: ["checklist", "steps", "diagram"],
  mortgage: ["keyNumbers", "chart", "compare"],
  generic: ["timeline", "chart"],
};

export function mockQuestions(request: string): Questions {
  const topic = detectTopic(request);
  return { language: "en", questions: BY_TOPIC[topic], blocks: PLANS[topic] };
}
