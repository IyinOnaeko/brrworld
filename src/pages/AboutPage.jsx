import { Link } from "react-router-dom";
import { PenLine, BookOpen } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function AboutPage() {
  const { darkMode } = useApp();

  return (
    <div
      className={`min-h-screen px-6 pt-28 pb-20 transition-colors duration-300 ${
        darkMode ? "bg-charcoal" : "bg-cream"
      }`}
    >
      <div className="max-w-2xl mx-auto animate-fade-in">
        <h1
          className={`font-serif text-2xl md:text-3xl mb-4 ${
            darkMode ? "text-cream" : "text-navy"
          }`}
        >
          BRR World exists for the things people don't say out loud.
        </h1>

        <div
          className={`space-y-6 text-sm leading-relaxed ${
            darkMode ? "text-cream/60" : "text-navy/60"
          }`}
        >
          <p className="font-serif text-lg">
            Breathe. Reflect. Recover.
          </p>

          <div
            className={`h-px w-16 ${
              darkMode ? "bg-white/10" : "bg-navy/10"
            }`}
          />

          <p>
            We built this because most mental health platforms feel like
            they're selling something. A subscription. A diagnosis. A
            five-step plan to fix yourself by Tuesday.
          </p>

          <p>
            BRR World is different. This is a quiet space. A place to say the
            things you can't say to the people around you. Anonymously.
            Without pressure to be inspirational about it.
          </p>

          <p>
            No accounts. No algorithms. No followers. No likes.
          </p>

          <div
            className={`rounded-2xl p-6 md:p-8 ${
              darkMode
                ? "bg-charcoal-light/50 border border-white/5"
                : "bg-white/60 border border-navy/5"
            }`}
          >
            <p
              className={`font-serif text-base mb-4 ${
                darkMode ? "text-cream" : "text-navy"
              }`}
            >
              This is not:
            </p>
            <ul className="space-y-2">
              {[
                "A therapy booking site",
                "A motivational quote site",
                "A crisis-only hotline site",
                "A social media platform",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${
                      darkMode ? "bg-clay-light" : "bg-clay"
                    }`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-2xl p-6 md:p-8 ${
              darkMode
                ? "bg-sage-dark/10 border border-sage-dark/10"
                : "bg-sage/5 border border-sage/10"
            }`}
          >
            <p
              className={`font-serif text-base mb-4 ${
                darkMode ? "text-cream" : "text-navy"
              }`}
            >
              This is:
            </p>
            <ul className="space-y-2">
              {[
                "A quiet space",
                "A first step",
                "A place to feel witnessed",
                "A place where your experience is valid",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 w-1 h-1 rounded-full shrink-0 ${
                      darkMode ? "bg-sage-light" : "bg-sage"
                    }`}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <h2
            className={`font-serif text-xl pt-4 ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            Why the UK?
          </h2>

          <p>
            Mental health support in the UK is stretched thin. NHS waiting
            lists are long. Private therapy is expensive. And the culture
            still tells people — especially men, carers, and working-class
            communities — to just get on with it.
          </p>

          <p>
            We focus on the hidden struggles. The ones that don't come with
            obvious symptoms. The ones that make people say "I'm fine"
            when they're drowning.
          </p>

          <p>
            Carer burnout. High-functioning anxiety. Quiet alcoholism.
            Grief that doesn't look like grief. The feeling that everyone
            else is coping and you're the only one falling apart.
          </p>

          <p>
            These are the things BRR World is for.
          </p>

          <h2
            className={`font-serif text-xl pt-4 ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            How it works
          </h2>

          <p>
            You can write anonymously. No sign-up. No email. Your words go
            into a moderation queue (we read everything — not to judge, but
            to keep this space safe). Once approved, they appear on the
            site where others can read them.
          </p>

          <p>
            Readers can respond with "I relate", "Thank you", or "I hear
            you". That's it. No comments. No debates. No performative
            empathy.
          </p>

          <p>
            UK crisis resources are always available if you need them. Not
            pushed in your face. Just there.
          </p>

          <div
            className={`h-px w-16 my-4 ${
              darkMode ? "bg-white/10" : "bg-navy/10"
            }`}
          />

          <p className="font-serif text-base">
            You don't have to pretend here.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-6">
            <Link
              to="/write"
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                darkMode
                  ? "bg-sage-dark text-cream hover:bg-sage"
                  : "bg-navy text-cream hover:bg-navy-light"
              }`}
            >
              <PenLine size={16} />
              Write something
            </Link>
            <Link
              to="/read"
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm transition-all duration-200 ${
                darkMode
                  ? "bg-white/5 text-cream/70 hover:bg-white/10"
                  : "bg-navy/5 text-navy/60 hover:bg-navy/10"
              }`}
            >
              <BookOpen size={16} />
              Read stories
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
