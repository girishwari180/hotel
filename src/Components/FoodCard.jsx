export default function FoodCard({ food, onAdd }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <img
        src={food.image}
        alt={food.name}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <span className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-950 dark:text-rose-200">
          {food.tag}
        </span>

        <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">
          {food.name}
        </h3>

        <p className="mt-2 text-lg font-bold text-teal-800 dark:text-teal-300">
          ₹{food.price.toLocaleString("en-IN")}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onAdd(food)}
            className="rounded-md border border-rose-300 px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-200"
          >
            Wishlist
          </button>

          <button
            type="button"
            className="rounded-md bg-teal-700 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
          >
            Order Now
          </button>
        </div>
      </div>
    </article>
  );
}