import { useEffect } from "react";
import { getGuide } from "@/lib/history/guides";
import { useGuideActions } from "../store/GuideStoreProvider";

/** Loads the guide from IndexedDB into the store. */
export function useGuideRecord(id: string) {
  const { loaded, notFound } = useGuideActions();

  useEffect(() => {
    let alive = true;
    getGuide(id)
      .then((record) => {
        if (!alive) return;
        if (record) loaded(record);
        else notFound();
      })
      .catch(() => alive && notFound());
    return () => {
      alive = false;
    };
  }, [id, loaded, notFound]);
}
