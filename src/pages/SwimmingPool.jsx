const facilities = [
  ['Infinity Edge', 'Relax beside a scenic edge pool with cushioned loungers and towel service.'],
  ['Aqua Fitness', 'Guided morning sessions for low-impact movement and wellness.'],
  ['Family Swim Lane', 'Dedicated shallow access for families during afternoon slots.'],
];

export default function SwimmingPool() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-lg bg-slate-950 text-white">
        <img
          src="https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=1600&q=80"
          alt="The Royal Nest pool"
          className="h-72 w-full object-cover opacity-80"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold">Swimming Pool</h1>
          <p className="mt-2 max-w-3xl text-slate-200">A temperature-controlled leisure pool with quiet morning hours, family sessions, and supervised evening access.</p>
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {facilities.map(([title, text]) => (
          <article key={title} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{text}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 grid gap-5 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Timings</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">6:00 AM - 10:00 AM, 3:00 PM - 9:00 PM</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Amenities</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Changing rooms, towel counter, lifeguard, poolside beverages, and kids floaters.</p>
        </div>
      </div>
    </section>
  );
}