import { Link } from "react-router-dom";
import { PenLine, BookOpen, Wind, Eye, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, CATEGORY_DESCRIPTIONS } from "../data/posts";
import GroundingWidget from "../components/GroundingWidget";

export default function HomePage() {
  const { darkMode } = useApp();

  const pillars = [
    {
      title: "Breathe",
      icon: Wind,
      body: "You don't have to explain yourself perfectly.",
    },
    {
      title: "Reflect",
      icon: Eye,
      body: "You're allowed to look at what hurts.",
    },
    {
      title: "Recover",
      icon: ArrowRight,
      body: "Not fix. Not rush. Just move forward slowly.",
    },
  ];

  const hiddenIssues = CATEGORIES.filter((c) => c !== "Other");

  return (
    <div className="space-y-0">
      {/* Hero */}
      <section
        className={`min-h-[85vh] flex items-center justify-center px-6 transition-colors duration-300 ${
          darkMode ? "bg-charcoal" : "bg-cream"
        }`}
      >
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <h1
            className={`font-serif text-3xl sm:text-4xl md:text-5xl leading-snug mb-6 ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            Some things are hard
            <br />
            to say out loud.
          </h1>
          <p
            className={`font-serif text-xl sm:text-2xl mb-2 animate-fade-in-delay ${
              darkMode ? "text-cream/60" : "text-navy/50"
            }`}
          >
            You can say them here.
          </p>
          <p
            className={`text-sm mb-10 animate-fade-in-delay-2 ${
              darkMode ? "text-warm-grey/60" : "text-navy/35"
            }`}
          >
            Anonymous. Quiet. No pressure to be fixed.
            <br />
            Breathe. Reflect. Recover.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-2">
            <Link
              to="/write"
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                darkMode
                  ? "bg-sage-dark text-cream hover:bg-sage"
                  : "bg-navy text-cream hover:bg-navy-light"
              }`}
            >
              <PenLine size={16} />
              Write something anonymously
            </Link>
            <Link
              to="/read"
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm transition-all duration-200 ${
                darkMode
                  ? "bg-white/5 text-cream/70 hover:bg-white/10"
                  : "bg-navy/5 text-navy/60 hover:bg-navy/10"
              }`}
            >
              <BookOpen size={16} />
              Read what others have shared
            </Link>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section
        className={`py-24 px-6 transition-colors duration-300 ${
          darkMode ? "bg-navy-dark" : "bg-white"
        }`}
      >
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map(({ title, icon: Icon, body }) => (
            <div key={title} className="text-center space-y-4">
              <div className="flex justify-center">
                <Icon
                  size={28}
                  strokeWidth={1.5}
                  className={`${
                    darkMode ? "text-sage-light" : "text-sage"
                  }`}
                />
              </div>
              <h3
                className={`font-serif text-xl ${
                  darkMode ? "text-cream" : "text-navy"
                }`}
              >
                {title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  darkMode ? "text-cream/50" : "text-navy/50"
                }`}
              >
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hidden Issues */}
      <section
        className={`py-24 px-6 transition-colors duration-300 ${
          darkMode ? "bg-charcoal" : "bg-cream"
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className={`font-serif text-2xl md:text-3xl mb-4 ${
                darkMode ? "text-cream" : "text-navy"
              }`}
            >
              The things nobody talks about
            </h2>
            <p
              className={`text-sm ${
                darkMode ? "text-cream/40" : "text-navy/40"
              }`}
            >
              These aren't diagnoses. They're real feelings.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hiddenIssues.map((issue) => (
              <Link
                key={issue}
                to={`/read?category=${encodeURIComponent(issue)}`}
                className={`group rounded-xl p-6 transition-all duration-200 ${
                  darkMode
                    ? "bg-charcoal-light/50 border border-white/5 hover:border-sage-dark/30"
                    : "bg-white/60 border border-navy/5 hover:border-sage/30"
                }`}
              >
                <p
                  className={`font-serif text-base mb-2 transition-colors ${
                    darkMode
                      ? "text-cream group-hover:text-sage-light"
                      : "text-navy group-hover:text-sage-dark"
                  }`}
                >
                  "{issue}"
                </p>
                <p
                  className={`text-xs leading-relaxed line-clamp-2 ${
                    darkMode ? "text-cream/35" : "text-navy/35"
                  }`}
                >
                  {CATEGORY_DESCRIPTIONS[issue]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        className={`py-24 px-6 transition-colors duration-300 ${
          darkMode ? "bg-navy-dark" : "bg-white"
        }`}
      >
        <div className="max-w-3xl mx-auto">
          <h2
            className={`font-serif text-2xl md:text-3xl text-center mb-16 ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            How this works
          </h2>
          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Write anonymously",
                desc: "No account. No email. Just say what you need to say.",
              },
              {
                step: "02",
                title: "Read without judgement",
                desc: "See what others have shared. You might find yourself in their words.",
              },
              {
                step: "03",
                title: "Reflect privately",
                desc: "There's no algorithm. No feed. Just you and the space to think.",
              },
              {
                step: "04",
                title: "Seek help if and when you're ready",
                desc: "UK resources are here when you need them. No rush.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex items-start gap-6">
                <span
                  className={`text-xs font-mono shrink-0 mt-1 ${
                    darkMode ? "text-sage-dark" : "text-sage"
                  }`}
                >
                  {step}
                </span>
                <div>
                  <p
                    className={`font-medium mb-1 ${
                      darkMode ? "text-cream" : "text-navy"
                    }`}
                  >
                    {title}
                  </p>
                  <p
                    className={`text-sm ${
                      darkMode ? "text-cream/45" : "text-navy/45"
                    }`}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Grounding */}
      <section
        className={`py-24 px-6 transition-colors duration-300 ${
          darkMode ? "bg-charcoal" : "bg-cream"
        }`}
      >
        <div className="max-w-lg mx-auto">
          <h2
            className={`font-serif text-xl text-center mb-8 ${
              darkMode ? "text-cream/60" : "text-navy/60"
            }`}
          >
            Before you go
          </h2>
          <GroundingWidget />
        </div>
      </section>
    </div>
  );
}
