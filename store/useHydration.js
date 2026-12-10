"use client";

import { useEffect, useState } from "react";
import { useBoardStore } from "./useBoardStore";

// Loads saved tasks from LocalStorage once the page is in the browser.
// Returns true when the saved data is ready to render.
export function useHydration() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    Promise.resolve(useBoardStore.persist.rehydrate()).then(() =>
      setHydrated(true)
    );
  }, []);

  return hydrated;
}
