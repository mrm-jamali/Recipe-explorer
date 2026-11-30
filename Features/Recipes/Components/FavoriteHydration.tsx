"use client";

import { useEffect } from "react";
import { useFavariteStore } from "../store/FavariteStore";

export default function FavoriteHydration() {
  useEffect(() => {
    useFavariteStore.persist.rehydrate();
  }, []);

  return null;
}