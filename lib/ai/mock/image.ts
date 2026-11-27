import { sleep } from "./stream";

/** Placeholder illustration, returned after a realistic delay. */
export async function mockImage(alt: string): Promise<string> {
  await sleep(2500 + Math.random() * 2000);
  const label = alt.replace(/[<>&"]/g, "").slice(0, 60);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#efe2cf"/><circle cx="400" cy="210" r="90" fill="#fff" opacity=".6"/><text x="400" y="400" font-family="sans-serif" font-size="26" fill="#7a4a24" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
