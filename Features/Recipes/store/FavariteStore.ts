import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FavariteRecipe } from "@/type/type";

type FavariteState = {
  favarite: FavariteRecipe[];
 hasHydrated: boolean;
  addFavarite: (recipe: FavariteRecipe) => void;
  removeFavarite: (id: string) => void;
    setHasHydrated: (value: boolean) => void;
};




export const useFavariteStore = create<FavariteState>()(
  persist(
    (set) => ({
      favarite: [],
        hasHydrated: false,

  setHasHydrated: (value) => {
    set({ hasHydrated: value });
  },

      addFavarite: ({ idMeal, strMeal, strMealThumb }) => {
        set((state) => ({
          favarite: [
            ...state.favarite,
            { idMeal, strMeal, strMealThumb },
          ],
        }));
      },

      removeFavarite: (id) => {
        set((state) => ({
          favarite: state.favarite.filter(
            (item) => item.idMeal !== id
          ),
        }));
      },
    }),
    {
      name: "favorite-storage",
      skipHydration:true,
       partialize: (state) => ({
        favarite: state.favarite,
      }),
      onRehydrateStorage: () => (state, error) => {
        state?.setHasHydrated(true);

        if (error) {
          console.error("Hydration failed:", error);
        }
      },
    }
  )
);