import { Heart } from "lucide-react";

function FavariteCard({ recipe }: any) {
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

        <span className="shrink-0 text-xl text-red-500">
            <Heart size={35} className="text-orange-500" />
        </span>
      </div>

    </div>
  );
}

export default FavariteCard;