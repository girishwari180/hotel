import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <Link
      to={service.path}
      className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
    >
      <img src={service.image} alt={service.title} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="p-5">
        <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{service.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{service.description}</p>
      </div>
    </Link>
  );
}