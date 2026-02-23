import { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";

export default function GroundingWidget() {
  const { darkMode, dailyReflection } = useApp();
  const [breathing, setBreathing] = useState(false);
  const [seconds, setSeconds] = useState(30);
  const intervalRef = useRef(null);

  function startBreathing() {
    setBreathing(true);
    setSeconds(30);
  }

  useEffect(() => {
    if (!breathing) return;
    intervalRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          setBreathing(false);
          return 30;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [breathing]);

  return (
    <div
      className={`rounded-2xl p-8 text-center transition-colors duration-300 ${
        darkMode
          ? "bg-charcoal-light/50 border border-white/5"
          : "bg-sage/5 border border-sage/10"
      }`}
    >
      {breathing ? (
        <div className="space-y-6">
          <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full animate-breathe ${
                darkMode ? "bg-sage-dark/20" : "bg-sage/20"
              }`}
            />
            <span
              className={`relative text-2xl font-light ${
                darkMode ? "text-cream" : "text-navy"
              }`}
            >
              {seconds}
            </span>
          </div>
          <p
            className={`text-sm ${
              darkMode ? "text-cream/60" : "text-navy/50"
            }`}
          >
            Breathe in... hold... breathe out...
          </p>
          <button
            onClick={() => {
              setBreathing(false);
              setSeconds(30);
              clearInterval(intervalRef.current);
            }}
            className={`text-xs transition-colors ${
              darkMode
                ? "text-warm-grey/40 hover:text-warm-grey"
                : "text-navy/25 hover:text-navy/50"
            }`}
          >
            I'm done
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <p
            className={`font-serif text-base md:text-lg leading-relaxed ${
              darkMode ? "text-cream/70" : "text-navy/70"
            }`}
          >
            {dailyReflection}
          </p>
          <button
            onClick={startBreathing}
            className={`text-sm px-5 py-2.5 rounded-full transition-all duration-200 ${
              darkMode
                ? "bg-sage-dark/15 text-sage-light hover:bg-sage-dark/25"
                : "bg-sage/10 text-sage-dark hover:bg-sage/20"
            }`}
          >
            Pause for 30 seconds
          </button>
        </div>
      )}
    </div>
  );
}
