"use client";

import { SkeletonText } from "@/components/ui/Skeleton";
import { useGuide } from "../store/GuideStoreProvider";
import { selectStatus } from "../store/selectors";
import { ArticleHeader } from "./header/ArticleHeader";
import { BlockList } from "./BlockList";
import { GuideFeedback } from "./GuideFeedback";
import { GuideNotFound } from "./GuideNotFound";
import { StreamError } from "./StreamError";
import { StreamStatus } from "./StreamStatus";

export function GuideView() {
  const status = useGuide(selectStatus);

  if (status === "notFound") return <GuideNotFound />;

  return (
    <article className="flex flex-col gap-8 pb-16 pt-6">
      <ArticleHeader />
      {status === "loading" ? <SkeletonText lines={4} /> : <BlockList />}
      {status === "streaming" && <StreamStatus />}
      {status === "error" && <StreamError />}
      {status === "done" && <GuideFeedback />}
    </article>
  );
}
