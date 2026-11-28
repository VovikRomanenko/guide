import { HomeScreen } from "@/features/home/components/HomeScreen";
import { MAX_REQUEST_LENGTH } from "@/lib/limits";

/** `?q=` pre-fills the input (e.g. an off-topic question sent here from a guide); nothing starts by itself. */
export default async function Page({ searchParams }: PageProps<"/">) {
  const { q } = await searchParams;
  const draft = typeof q === "string" ? q.slice(0, MAX_REQUEST_LENGTH) : "";

  return <HomeScreen draft={draft} />;
}
