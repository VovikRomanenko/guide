import ReactMarkdown, { type Components } from "react-markdown";

/** Our reading typography for markdown — one place for every block that renders md. */
const COMPONENTS: Components = {
  h2: (p) => <h2 className="mb-3 mt-4 font-serif text-2xl font-semibold leading-snug tracking-tight" {...p} />,
  h3: (p) => <h3 className="mb-2 mt-3 font-serif text-xl font-semibold leading-snug" {...p} />,
  p: (p) => <p className="mb-4 last:mb-0" {...p} />,
  ul: (p) => <ul className="mb-4 list-disc space-y-1 pl-5 marker:text-accent last:mb-0" {...p} />,
  ol: (p) => <ol className="mb-4 list-decimal space-y-1 pl-5 marker:text-accent last:mb-0" {...p} />,
  strong: (p) => <strong className="font-semibold" {...p} />,
  a: (p) => <a className="text-accent underline underline-offset-2" target="_blank" rel="noreferrer" {...p} />,
  code: (p) => <code className="rounded bg-line/60 px-1 py-0.5 font-mono text-[0.9em]" {...p} />,
};

export function Markdown({ children }: { children?: string }) {
  if (!children) return null;
  return <ReactMarkdown components={COMPONENTS}>{children}</ReactMarkdown>;
}
