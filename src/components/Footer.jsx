import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import CrisisBar from "./CrisisBar";

export default function Footer() {
  const { darkMode } = useApp();

  return (
    <footer>
      <CrisisBar />
      <div
        className={`border-t transition-colors duration-300 ${
          darkMode
            ? "bg-charcoal border-white/5"
            : "bg-navy text-cream/70 border-navy"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className={`text-lg font-semibold mb-2 ${darkMode ? "text-cream" : "text-cream"}`}>
                BRR World
              </p>
              <p className={`text-sm leading-relaxed ${darkMode ? "text-warm-grey" : "text-cream/50"}`}>
                Breathe. Reflect. Recover.
                <br />
                For the things people don't say out loud.
              </p>
            </div>
            <div>
              <p className={`text-sm font-medium mb-3 ${darkMode ? "text-cream/70" : "text-cream/70"}`}>
                Navigate
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { to: "/", label: "Home" },
                  { to: "/read", label: "Read stories" },
                  { to: "/write", label: "Write anonymously" },
                  { to: "/about", label: "About BRR" },
                ].map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    className={`text-sm transition-colors w-fit ${
                      darkMode
                        ? "text-warm-grey hover:text-cream"
                        : "text-cream/40 hover:text-cream/70"
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className={`text-sm font-medium mb-3 ${darkMode ? "text-cream/70" : "text-cream/70"}`}>
                Immediate support
              </p>
              <p className={`text-sm ${darkMode ? "text-warm-grey" : "text-cream/40"}`}>
                Samaritans:{" "}
                <a href="tel:116123" className="text-sage-light hover:underline">
                  116 123
                </a>
              </p>
              <p className={`text-sm mt-1 ${darkMode ? "text-warm-grey" : "text-cream/40"}`}>
                Shout:{" "}
                <span className="text-sage-light">Text SHOUT to 85258</span>
              </p>
            </div>
          </div>
          <div
            className={`mt-10 pt-6 border-t text-center text-xs ${
              darkMode
                ? "border-white/5 text-warm-grey/50"
                : "border-cream/10 text-cream/25"
            }`}
          >
            BRR World &copy; {new Date().getFullYear()} &middot; No data
            collected. No accounts required. Just a quiet space.
          </div>
        </div>
      </div>
    </footer>
  );
}
