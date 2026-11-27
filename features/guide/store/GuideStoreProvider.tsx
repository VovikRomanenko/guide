"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useStore } from "zustand";
import { createGuideStore, type GuideStoreApi } from "./createGuideStore";
import type { GuideStore } from "./types";

const GuideStoreContext = createContext<GuideStoreApi | null>(null);

export function GuideStoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createGuideStore);
  return <GuideStoreContext.Provider value={store}>{children}</GuideStoreContext.Provider>;
}

export function useGuideStoreApi() {
  const store = useContext(GuideStoreContext);
  if (!store) throw new Error("useGuide must be used inside <GuideStoreProvider>");
  return store;
}

/** Subscribe to a slice: the component re-renders only when that slice changes. */
export function useGuide<T>(selector: (s: GuideStore) => T): T {
  return useStore(useGuideStoreApi(), selector);
}

export const useGuideActions = () => useGuide((s) => s.actions);
