import { useState } from "react";
import { useLocation } from "react-router-dom";
import FoodCard from "../components/FoodCard.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { foods } from "../data.js";

export default function Dining() {
  const { addItem, count } = useWishlist();
  const location = useLocation();

  const [message, setMessage] = useState("");

  function handleAdd(food) {
    addItem(food);
    setMessage(`${food.name} added to wishlist successfully!`);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

      {location.state?.message && (
        <p className="mb-5 rounded-md bg-amber-50 p-3 text-sm font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
          {location.state.message}
        </p>
      )}

      {message && (
        <p className="mb-5 rounded-md bg-emerald-50 p-3 text-sm font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
          {message}
        </p>
      )}

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">
            Dining
          </h1>

          <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
            Browse signature dishes and add favorites to your shared wishlist.
          </p>
        </div>

        <p className="rounded-md bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 dark:bg-rose-950 dark:text-rose-200">
          Wishlist count: {count}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            onAdd={handleAdd}
          />
        ))}
      </div>
    </section>
  );
}