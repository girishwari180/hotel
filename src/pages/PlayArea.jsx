const groups = [
  ['Indoor Games', ['Table tennis', 'Chess lounge', 'Carrom boards', 'VR racing corner']],
  ['Outdoor Games', ['Badminton court', 'Mini football turf', 'Garden bowling', 'Evening group games']],
  ['Kids Zone', ['Soft play maze', 'Story corner', 'Creative craft table', 'Supervised toddler area']],
];

export default function PlayArea() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Play Area</h1>
          <p className="mt-3 text-lg leading-8 text-slate-600 dark:text-slate-300">A lively recreation floor for families, friends, and young guests, with separate zones for skill games, outdoor movement, and supervised kids activities.</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1400&q=80"
          alt="Play area"
          className="h-80 w-full rounded-lg object-cover shadow-sm"
        />
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {groups.map(([title, items]) => (
          <article key={title} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h2>
            <ul className="mt-4 grid gap-2">
              {items.map((item) => (
                <li key={item} className="rounded-md bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}