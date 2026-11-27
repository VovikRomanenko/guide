import type { Article, Block } from "@/lib/schemas";
import type { Answer } from "@/lib/types";
import { answerOf, answered } from "../answers";

export function tireArticle(answers: Answer[]): Article {
  const onMotorway = answered(answers, "location", "motorway");
  const beginner = answered(answers, "level", "never");
  const car = answerOf(answers, "car") || "your car";
  const noJack = !answered(answers, "tools", "jack");

  const blocks: Block[] = [
    {
      type: "checklist",
      title: "Check you have these",
      items: ["Spare wheel (inflated!)", "Jack", "Wheel wrench", "Wheel chock or a brick", "Gloves and a torch"],
    },
    noJack
      ? { type: "callout", tone: "warning", title: "No jack?", text: "Look under the boot floor — most cars hide it next to the spare. Without a jack, stop here and call for help." }
      : { type: "callout", tone: "tip", title: "Your jack", text: `On a ${car.toLowerCase()} the jack usually sits under the boot floor next to the spare.` },
    {
      type: "image",
      prompt: `Clean technical illustration of a ${car} side view, jack placed under the reinforced pinch weld behind the front wheel, arrow pointing to the jacking point, flat colors, no text`,
      alt: "Where the jack goes under the car",
      caption: "Jack goes only under the reinforced notch on the sill — never under the floor.",
    },
    {
      type: "steps",
      title: "Changing the wheel",
      items: [
        { title: "Secure the car", detail: "Handbrake on, first gear (or P). Put a chock behind the wheel diagonally opposite.", tip: beginner ? "If the car rolls even a little, stop and re-park on flatter ground." : null },
        { title: "Loosen nuts while the wheel is on the ground", detail: "Half a turn each, anticlockwise. Use your foot on the wrench if it's tight.", tip: null },
        { title: "Jack it up", detail: "Raise until the tyre is ~3 cm off the ground.", tip: null },
        { title: "Swap the wheel", detail: "Remove nuts, pull the wheel straight towards you, fit the spare.", tip: null },
        { title: "Tighten in a star pattern", detail: "Hand-tight first, lower the car, then fully tighten in a star order.", tip: null },
      ],
    },
    {
      type: "diagram",
      title: "Tightening order (star pattern)",
      mermaid: "flowchart LR\n  A((1 top)) --> B((2 bottom-right))\n  B --> C((3 left))\n  C --> D((4 right))\n  D --> E((5 bottom-left))",
      caption: "Crossing over keeps the wheel seated evenly.",
    },
    {
      type: "table",
      caption: "Typical nut torque",
      columns: ["Car type", "Torque", "By hand ≈"],
      rows: [
        ["Small hatchback", "90–110 Nm", "Firm push with body weight"],
        ["Sedan", "100–120 Nm", "Full body weight on wrench"],
        ["SUV / crossover", "130–160 Nm", "Body weight + small bounce"],
      ],
    },
    { type: "prose", md: "**Re-check the nuts after 50 km.** A space-saver spare is limited to **80 km/h** — get the real tyre repaired soon." },
  ];

  return {
    title: onMotorway ? "Flat tyre on a motorway: what to do now" : `Changing a tyre on a ${car.toLowerCase()}`,
    tldr: onMotorway
      ? "Don't change it yourself on a motorway shoulder. Get behind the barrier and call for help; the steps below are for later."
      : "Secure the car, loosen the nuts, jack it up at the right point, swap, and tighten in a star pattern. About 20–30 minutes.",
    readingMinutes: 4,
    personalization: [
      `Written for a ${car.toLowerCase()}`,
      beginner ? "Extra detail — first time with a jack" : "Short steps — you've seen it done",
      onMotorway ? "Safety first: you're on a motorway" : "You're somewhere safe to work",
    ],
    safety: onMotorway
      ? { level: "stop", title: "Do this first — don't change it on the motorway", actions: ["Hazard lights on", "Everyone out on the side away from traffic", "Stand behind the barrier", "Call roadside assistance or 112"] }
      : { level: "caution", title: "Work on flat, firm ground", actions: ["Never put any part of your body under a car on a jack"] },
    blocks,
  };
}
