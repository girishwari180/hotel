
import { useWishlist } from '../context/WishlistContext.jsx';

export default function Wishlist() {
  const { wishlist, removeItem, clearWishlist } = useWishlist();

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Wishlist</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Your saved dining selections are ready for review.</p>
        </div>
        <button type="button" onClick={clearWishlist} className="rounded-md border border-rose-300 px-4 py-2 font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-200">
          Clear All
        </button>
      </div>
      <div className="mt-6 grid gap-4">
        {wishlist.map((item) => (
          <article key={item.id} className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
            <img src={item.image} alt={item.name} className="h-28 w-full rounded-md object-cover sm:w-36" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{item.name}</h2>
              <p className="text-slate-600 dark:text-slate-300">₹{item.price.toLocaleString('en-IN')} • {item.tag}</p>
            </div>
            <button type="button" onClick={() => removeItem(item.id)} className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
            Remove
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}