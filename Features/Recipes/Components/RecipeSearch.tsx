"use client"
import { useEffect} from "react"
import { GetRecipeByName } from "../services/recipeService";
import type { Recipe } from "@/type/type";

import { useRecipeSearch } from "@/app/context/useRecipeSearch";


// interface RecipeSearchProps {
//   setResult: React.Dispatch<React.SetStateAction<Recipe[]>>;
  
// }

function RecipeSearch() {


 
   const {search,setSearch}=useRecipeSearch()

  

  return (
<div className="flex w-full max-w-2xl items-center gap-2">
  <input
    type="text"
    onChange={(e) => setSearch(e.target.value)}
    value={search}
    placeholder="Search for a recipe..."
    aria-label="Search for a recipe"
    className="h-12 flex-1 rounded-lg bg-white px-4 text-sm text-black outline-none placeholder:text-gray-500"
  />

  <button
    type="button"
    className="h-12 shrink-0 rounded-lg bg-green-500 px-5 text-sm font-semibold text-black hover:bg-green-400"
  >
    Search
  </button>
</div>
  )
}

export default RecipeSearch