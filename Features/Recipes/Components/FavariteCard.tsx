import { Heart } from "lucide-react";
import { useFavariteStore } from "../store/FavariteStore";

function FavariteCard({ recipe }: any) {
  const removeFavarite = useFavariteStore(
  (state) => state.removeFavarite
);
const handleRemoveFavorite = () => {
  removeFavarite(recipe.idMeal);
};
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Image */}
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Recipe Name */}
      <div className="flex items-center justify-between gap-3 p-4">
        <p className="line-clamp-1 text-sm font-semibold text-gray-800 sm:text-base">
          {recipe.strMeal}
        </p>

   <button
  type="button"
  onClick={handleRemoveFavorite}
  aria-label="Remove from favorites"
  className="shrink-0 text-red-500 transition-transform hover:scale-110"
>
  <Heart size={20} fill="red" stroke="red" />
</button>
      </div>

    </div>
  );
}

export default FavariteCard;