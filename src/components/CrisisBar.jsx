import { useState } from "react";
import { ChevronDown, ChevronUp, Phone, ExternalLink } from "lucide-react";
import { useApp } from "../context/AppContext";
import { CRISIS_RESOURCES } from "../data/posts";

export default function CrisisBar() {
  const [expanded, setExpanded] = useState(false);
  const { darkMode } = useApp();

  return (
    <div
      className={`transition-colors duration-300 ${
        darkMode ? "bg-navy-dark" : "bg-navy-light"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full py-4 flex items-center justify-between text-left"
        >
          <p className="text-sm text-cream/60">
            If you're in immediate danger or crisis, help is available now.
          </p>
          {expanded ? (
            <ChevronUp size={16} className="text-cream/40 shrink-0 ml-4" />
          ) : (
            <ChevronDown size={16} className="text-cream/40 shrink-0 ml-4" />
          )}
        </button>

        {expanded && (
          <div className="pb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CRISIS_RESOURCES.map((r) => (
              <div
                key={r.name}
                className="rounded-xl p-4 bg-white/5 border border-white/5"
              >
                <p className="text-sm font-medium text-cream/80 mb-1">
                  {r.name}
                </p>
                <p className="text-xs text-cream/40 mb-3">{r.description}</p>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-xs text-sage-light">
                    <Phone size={12} />
                    {r.phone}
                  </span>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-clay-light hover:underline"
                  >
                    <ExternalLink size={12} />
                    Visit
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
