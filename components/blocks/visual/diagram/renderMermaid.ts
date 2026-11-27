export type DiagramColors = { card: string; ink: string; muted: string; accent: string; line: string };

let counter = 0;

/**
 * Mermaid source → SVG string. Mermaid (~600 KB) is imported on first use only.
 * `parse` first: an invalid diagram throws there, before mermaid touches the DOM.
 */
export async function renderMermaid(source: string, c: DiagramColors): Promise<string> {
  const { default: mermaid } = await import("mermaid");

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    fontFamily: "inherit",
    themeVariables: {
      fontSize: "14px",
      primaryColor: c.card,
      primaryBorderColor: c.accent,
      primaryTextColor: c.ink,
      secondaryColor: c.card,
      tertiaryColor: c.card,
      lineColor: c.muted,
      edgeLabelBackground: c.card,
      clusterBkg: c.card,
      clusterBorder: c.line,
    },
  });

  await mermaid.parse(source);
  const { svg } = await mermaid.render(`mermaid-${++counter}`, source);
  return svg;
}
