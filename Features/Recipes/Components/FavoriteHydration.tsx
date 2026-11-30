
"use client";

import { useEffect } from "react";
import { useFavariteStore } from "../store/FavariteStore";

let hydrationPromise: Promise<void> | null = null;

export default function FavoriteHydration() {
  useEffect(() => {
    if (!hydrationPromise) {
      hydrationPromise = useFavariteStore.persist.rehydrate();
    }
  }, []);

  return null;
}
