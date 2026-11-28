import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { GuideRecord } from "./types";

interface GuideDB extends DBSchema {
  guides: { key: string; value: GuideRecord; indexes: { createdAt: number } };
}

let dbPromise: Promise<IDBPDatabase<GuideDB>> | null = null;

/** Opened lazily — IndexedDB exists only in the browser. */
export function db() {
  dbPromise ??= openDB<GuideDB>("just-for-me", 1, {
    upgrade(d) {
      d.createObjectStore("guides", { keyPath: "id" }).createIndex("createdAt", "createdAt");
    },
  });
  // A failed open (private mode, quota, blocked) must not stick for the whole session: the next call tries again.
  // The caller still gets the rejection from the promise returned below.
  dbPromise.catch(() => {
    dbPromise = null;
  });
  return dbPromise;
}
