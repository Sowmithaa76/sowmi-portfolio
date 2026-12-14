import { useState } from "react";
import { NavLink, Link } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Education", to: "/education" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-30 w-full border-b border-gold/15 bg-navy/80 px-[8%] py-4 backdrop-blur-md md:px-[10%]">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-display text-2xl font-semibold tracking-wide text-cream transition hover:text-gold"
        >
          Sowmithaa<span className="text-gold">.</span>
        </Link>

        <button
          type="button"
          className="rounded-lg border border-gold/25 p-2 text-lg text-cream transition hover:border-gold hover:text-gold md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `relative pb-1 text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold ${
                  isActive ? "text-gold" : "text-cream/85"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {open && (
        <nav className="mt-4 flex flex-col gap-2 border-t border-gold/15 pt-4 md:hidden">
          {links.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium tracking-wide transition ${
                  isActive
                    ? "bg-gold/10 text-gold"
                    : "text-cream/85 hover:bg-white/5 hover:text-gold"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
