import { Link, useParams } from "react-router-dom";
import { rooms } from "../data.js";

export default function RoomDetails() {
  const { id } = useParams();
  const room = rooms.find((item) => item.id === id);

  if (!room) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">
          Room not found
        </h1>

        <Link
          to="/rooms"
          className="mt-5 inline-block rounded-md bg-teal-700 px-5 py-3 font-semibold text-white"
        >
          Back to Rooms
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <img
          src={room.image}
          alt={room.name}
          className="h-[420px] w-full rounded-lg object-cover shadow-sm"
        />

        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
            Room Details
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-950 dark:text-white">
            {room.name}
          </h1>

          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            {room.description}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Info icon="Room" label="Type" value={room.type} />
            <Info icon="Size" label="Size" value={room.size} />
            <Info icon="Guests" label="Guests" value={room.occupancy} />
          </div>

          <ul className="mt-6 grid gap-2">
            {room.features.map((feature) => (
              <li
                key={feature}
                className="rounded-md bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="text-3xl font-bold text-teal-800 dark:text-teal-300">
              ₹{room.price.toLocaleString("en-IN")} / night
            </p>

            <Link
              to="/booking"
              className="rounded-md bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
            >
              Book This Room
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="rounded-lg bg-slate-100 p-3 dark:bg-slate-800">
      <div className="text-sm font-semibold text-teal-700 dark:text-teal-300">
        {icon}
      </div>

      <p className="mt-2 text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
        {label}
      </p>

      <p className="text-sm font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}