export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <p className="font-semibold text-slate-900 dark:text-white">The Royal Nest</p>
        <p>Luxury stays, dining, recreation, and family spaces under one roof.</p>
        <p className="md:text-right">Open daily: 24-hour front desk</p>
      </div>
    </footer>
  );
}