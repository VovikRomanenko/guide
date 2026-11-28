"use client";

import { SkeletonText } from "@/components/ui/Skeleton";
import { useGuide } from "../store/GuideStoreProvider";
import { selectStatus, selectWaitingForFirstChunk } from "../store/selectors";
import { ArticleHeader } from "./header/ArticleHeader";
import { BlockList } from "./BlockList";
import { GuideFeedback } from "./GuideFeedback";
import { FollowUpSection } from "./followUp/FollowUpSection";
import { GuideNotFound } from "./GuideNotFound";
import { StreamError } from "./StreamError";
import { StreamStatus } from "./StreamStatus";
import { GuidePreparing } from "./preparing/GuidePreparing";

export function GuideView() {
  const status = useGuide(selectStatus);
  const waiting = useGuide(selectWaitingForFirstChunk);

  if (status === "notFound") return <GuideNotFound />;
  if (waiting) return <GuidePreparing />;

  return (
    <article className="flex flex-col gap-8 pb-16 pt-6">
      <ArticleHeader />
      {status === "loading" ? <SkeletonText lines={4} /> : <BlockList />}
      {status === "streaming" && <StreamStatus />}
      {status === "error" && <StreamError />}
      <FollowUpSection />
      {status === "done" && <GuideFeedback />}
    </article>
  );
}
