import { redirect } from "next/navigation";
import { AskScreen } from "@/components/ask/AskScreen";

export default async function Page({ searchParams }: PageProps<"/ask">) {
  const { q } = await searchParams;
  const request = typeof q === "string" ? q.trim() : "";
  if (!request) redirect("/");

  // key: a new request starts a fresh flow
  return <AskScreen key={request} request={request} />;
}
