
import Link from "next/link";
import {
  ChefHat,
  Heart,
  Lightbulb,
  Smile,
  Utensils,
  ArrowRight,
  Leaf,
} from "lucide-react";

const features = [
  {
    icon: Utensils,
    title: "Easy Recipes",
    description:
      "Simple and clear recipes for every skill level.",
  },
  {
    icon: Heart,
    title: "Save Your Favorites",
    description:
      "Keep your favorite recipes in one place.",
  },
  {
    icon: Lightbulb,
    title: "Cooking Inspiration",
    description:
      "Discover new ideas and make cooking more enjoyable.",
  },
  {
    icon: Smile,
    title: "Enjoy Every Meal",
    description:
      "Explore delicious meals and enjoy your cooking journey.",
  },
];

function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Hero Section */}
      <section className="overflow-hidden bg-[#fafbf8]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:px-12 lg:py-24">

          <div className="flex flex-col items-start">
            <span className="mb-6 flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              <Heart size={17} fill="currentColor" />
              About Us
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Welcome to
              <span className="mt-2 block text-green-600">
                Recipe Explorer!
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              We love food, cooking, and discovering
              delicious recipes. Recipe Explorer helps
              you find new meals, explore different
              flavors, and enjoy cooking at home.
              Our goal is to make your cooking journey
              simple and enjoyable, one recipe at a time.
            </p>

            <Link
              href="/Recipe"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-green-600 px-7 py-3.5 font-semibold text-white transition hover:bg-green-700"
            >
              Explore Recipes
              <ArrowRight size={19} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-green-100 blur-2xl" />

            <img
              src="/images/recipe-hero.jpg"
              alt="Delicious food and fresh ingredients"
              className="relative h-[320px] w-full rounded-3xl object-cover shadow-xl sm:h-[430px]"
            />
          </div>

        </div>
      </section>

      {/* Mission Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">

        <div className="mx-auto mb-12 max-w-2xl text-center">
          <ChefHat
            size={38}
            className="mx-auto mb-4 text-green-600"
          />

          <h2 className="text-3xl font-bold sm:text-4xl">
            Our Mission
          </h2>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-green-500" />

          <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
            To inspire everyone to cook delicious meals
            at home with simple recipes, helpful ideas,
            and a love for good food.
          </p>
        </div>

        {/* Features */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl bg-gray-50 px-6 py-9 text-center transition duration-300 hover:-translate-y-2 hover:bg-green-50 hover:shadow-lg"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-green-600 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                  <Icon size={32} strokeWidth={1.8} />
                </div>

                <h3 className="text-lg font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-green-50 px-6 py-12 text-center">

          <Leaf
            className="absolute left-8 top-8 text-green-300"
            size={35}
          />

          <div className="relative">
            <ChefHat
              size={36}
              className="mx-auto mb-4 text-green-600"
            />

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Happy Cooking!
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">
              Discover new flavors, try exciting recipes,
              and make every meal a special experience.
            </p>

            <Link
              href="/Recipe"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Start Exploring
              <ArrowRight size={18} />
            </Link>
          </div>

          <Heart
            className="absolute bottom-7 right-8 text-green-300"
            size={35}
          />
        </div>
      </section>

    </main>
  );
}

export default AboutPage;
