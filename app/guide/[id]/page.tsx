import { GuideScreen } from "@/features/guide/components/GuideScreen";

export default async function Page({ params }: PageProps<"/guide/[id]">) {
  const { id } = await params;
  // key: switching between guides starts with a fresh store
  return <GuideScreen key={id} id={id} />;
}
