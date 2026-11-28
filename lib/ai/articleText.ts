import type { Article, Block } from "@/lib/schemas";

/**
 * The article as plain text for a model's context: what the reader saw, without
 * JSON keys, mermaid syntax or image prompts — fewer tokens, the same meaning.
 */
export function articleText(article: Article): string {
  return [`# ${article.title}`, article.tldr, ...article.blocks.map(blockText)].join("\n\n");
}

const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

function blockText(b: Block): string {
  switch (b.type) {
    case "prose":
      return b.md;
    case "callout":
      return `[${b.tone}] ${b.title}: ${b.text}`;
    case "steps":
      return `${b.title}\n${b.items.map((s, i) => `${i + 1}. ${s.title} — ${s.detail}`).join("\n")}`;
    case "checklist":
      return `${b.title}\n${list(b.items)}`;
    case "timeline":
      return `${b.title}\n${list(b.items.map((t) => `${t.when}: ${t.what}`))}`;
    case "table":
      return `${b.caption}\n${[b.columns, ...b.rows].map((r) => r.join(" | ")).join("\n")}`;
    case "chart":
      return `[chart] ${b.title}${b.note ? ` — ${b.note}` : ""}`;
    case "keyNumbers":
      return list(b.items.map((n) => `${n.value} ${n.label}`));
    case "compare":
      return `${b.title}\n${list(b.options.map((o) => `${o.name}${o.verdict ? `: ${o.verdict}` : ""}`))}`;
    case "diagram":
      return `[diagram] ${b.title}${b.caption ? ` — ${b.caption}` : ""}`;
    case "image":
      return `[picture] ${b.caption}`;
  }
}
