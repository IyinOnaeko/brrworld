import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun, PenLine } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { darkMode, setDarkMode } = useApp();
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/read", label: "Read" },
    { to: "/write", label: "Write" },
    { to: "/about", label: "About" },
  ];

  function isActive(path) {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
        darkMode
          ? "bg-charcoal/90 border-white/5"
          : "bg-cream/90 border-navy/5"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileOpen(false)}>
          <span
            className={`text-lg font-semibold tracking-tight transition-colors ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            BRR
          </span>
          <span
            className={`text-xs tracking-widest uppercase transition-colors ${
              darkMode ? "text-warm-grey" : "text-navy/50"
            }`}
          >
            World
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm transition-colors duration-200 ${
                isActive(to)
                  ? darkMode
                    ? "text-sage-light"
                    : "text-sage-dark"
                  : darkMode
                  ? "text-warm-grey hover:text-cream"
                  : "text-navy/60 hover:text-navy"
              }`}
            >
              {label}
            </Link>
          ))}

          <Link
            to="/write"
            className={`flex items-center gap-1.5 text-sm px-4 py-2 rounded-full transition-all duration-200 ${
              darkMode
                ? "bg-sage-dark/20 text-sage-light hover:bg-sage-dark/30"
                : "bg-sage/10 text-sage-dark hover:bg-sage/20"
            }`}
          >
            <PenLine size={14} />
            Write
          </Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${
              darkMode
                ? "text-warm-grey hover:text-cream hover:bg-white/5"
                : "text-navy/40 hover:text-navy hover:bg-navy/5"
            }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${
              darkMode
                ? "text-warm-grey hover:text-cream"
                : "text-navy/40 hover:text-navy"
            }`}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`p-2 ${darkMode ? "text-cream" : "text-navy"}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`md:hidden border-t px-6 py-6 space-y-4 transition-colors ${
            darkMode
              ? "bg-charcoal border-white/5"
              : "bg-cream border-navy/5"
          }`}
        >
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={`block text-base transition-colors ${
                isActive(to)
                  ? darkMode
                    ? "text-sage-light"
                    : "text-sage-dark"
                  : darkMode
                  ? "text-warm-grey"
                  : "text-navy/60"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            to="/write"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-2 text-base mt-2 px-4 py-2.5 rounded-full w-fit transition-colors ${
              darkMode
                ? "bg-sage-dark/20 text-sage-light"
                : "bg-sage/10 text-sage-dark"
            }`}
          >
            <PenLine size={16} />
            Write something
          </Link>
        </div>
      )}
    </nav>
  );
}
