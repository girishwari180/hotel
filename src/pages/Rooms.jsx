import RoomCard from '../components/RoomCard.jsx';
import { rooms } from '../data.js';

export default function Rooms() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Rooms & Suites</h1>
          <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">Choose from curated stays with complete amenities and quick booking access.</p>
        </div>
        <p className="rounded-md bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">{rooms.length} room types available</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}