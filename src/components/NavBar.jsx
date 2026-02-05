import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "../data/profile";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4">
        <a
          href="#home"
          className="text-lg font-semibold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 dark:text-slate-100 dark:focus-visible:ring-offset-slate-950"
          aria-label={`${profile.name} – back to top`}
        >
          {profile.name}
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 md:hidden dark:text-slate-400 dark:focus-visible:ring-offset-slate-950"
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? (
            <span className="text-xl" aria-hidden="true">
              ×
            </span>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
        <ul
          id="nav-menu"
          className={`absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-950 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:py-0 ${
            menuOpen ? "flex" : "hidden"
          }`}
        >
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={closeMenu}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 md:rounded-none md:px-0 md:py-0 md:hover:bg-transparent dark:md:hover:bg-transparent"
              >
                {label}
              </a>
            </li>
          ))}
          <li className="mt-2 md:mt-0">
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
