import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";

const links = [
  ["Home", "/"],
  ["Rooms", "/rooms"],
  ["Dining", "/dining"],
  ["Pool", "/pool"],
  ["Play Area", "/play-area"],
  ["Booking", "/booking"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { count } = useWishlist();

  const navClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950"
        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/92 backdrop-blur dark:border-slate-800 dark:bg-slate-950/92">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-xl font-bold tracking-wide text-teal-800 dark:text-teal-300"
        >
          The Royal Nest
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} className={navClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/wishlist"
            aria-label={`Wishlist with ${count} items`}
            className="relative rounded-md border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Wishlist
            <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-rose-600 px-1 text-xs font-bold text-white">
              {count}
            </span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-md border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-md border border-slate-200 px-3 py-2 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-100"
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <nav className="grid gap-1 border-t border-slate-200 px-4 py-3 lg:hidden dark:border-slate-800">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={navClass}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}