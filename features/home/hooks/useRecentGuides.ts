import { useEffect, useState } from "react";
import { listRecent } from "@/lib/history/guides";
import type { GuideRecord } from "@/lib/history/types";

/** Saved guides from IndexedDB, newest first. `null` until loaded (IndexedDB exists only in the browser). */
export function useRecentGuides() {
  const [guides, setGuides] = useState<GuideRecord[] | null>(null);

  useEffect(() => {
    let alive = true;
    listRecent()
      .then((list) => alive && setGuides(list))
      .catch(() => alive && setGuides([]));
    return () => {
      alive = false;
    };
  }, []);

  return guides;
}
