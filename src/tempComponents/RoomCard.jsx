import { Link } from "react-router-dom";

export default function RoomCard({ room }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <img
        src={room.image}
        alt={room.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
            {room.name}
          </h3>

          <span className="flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-sm font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-200">
            Star {room.rating}
          </span>
        </div>

        <p className="mt-3 text-2xl font-bold text-teal-800 dark:text-teal-300">
          ₹{room.price.toLocaleString("en-IN")}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {room.features.map((feature) => (
            <span
              key={feature}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            to={`/rooms/${room.id}`}
            className="rounded-md border border-teal-700 px-3 py-2 text-center text-sm font-semibold text-teal-800 hover:bg-teal-50 dark:border-teal-300 dark:text-teal-200 dark:hover:bg-slate-800"
          >
            View Details
          </Link>

          <Link
            to="/booking"
            className="rounded-md bg-teal-700 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}