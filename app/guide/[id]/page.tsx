import type { Metadata } from "next";
import { GuideScreen } from "@/features/guide/components/GuideScreen";

// Guides live in the visitor's browser (IndexedDB) — there is nothing here for search engines.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function Page({ params }: PageProps<"/guide/[id]">) {
  const { id } = await params;
  // key: switching between guides starts with a fresh store
  return <GuideScreen key={id} id={id} />;
}
