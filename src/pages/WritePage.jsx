import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, Check, Loader2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, AGE_RANGES, UK_REGIONS } from "../data/posts";

export default function WritePage() {
  const { darkMode, submitPost } = useApp();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({
    title: "",
    body: "",
    category: "",
    ageRange: "",
    region: "",
    contentWarning: false,
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.body.trim() || form.body.trim().length < 10) {
      setError("Please write at least 10 characters.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await submitPost({
        title: form.title.trim() || null,
        body: form.body.trim(),
        category: form.category || "Other",
        ageRange: form.ageRange || null,
        region: form.region || null,
        contentWarning: form.contentWarning,
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err.response?.data?.error || "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = `w-full rounded-xl px-4 py-3 text-sm transition-colors duration-200 outline-none ${
    darkMode
      ? "bg-charcoal-light/50 border border-white/5 text-cream placeholder:text-warm-grey/40 focus:border-sage-dark/40"
      : "bg-white/60 border border-navy/5 text-navy placeholder:text-navy/30 focus:border-sage/40"
  }`;

  const labelClass = `block text-xs mb-2 ${
    darkMode ? "text-cream/50" : "text-navy/50"
  }`;

  if (submitted) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center px-6 transition-colors duration-300 ${
          darkMode ? "bg-charcoal" : "bg-cream"
        }`}
      >
        <div className="max-w-md text-center animate-fade-in space-y-6">
          <div
            className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${
              darkMode ? "bg-sage-dark/20" : "bg-sage/10"
            }`}
          >
            <Check
              size={28}
              className={darkMode ? "text-sage-light" : "text-sage"}
            />
          </div>
          <h2
            className={`font-serif text-2xl ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            Your words have been received.
          </h2>
          <p
            className={`text-sm leading-relaxed ${
              darkMode ? "text-cream/50" : "text-navy/50"
            }`}
          >
            They'll be reviewed gently before being shared. This usually
            happens within 24 hours. Thank you for trusting this space.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({
                  title: "",
                  body: "",
                  category: "",
                  ageRange: "",
                  region: "",
                  contentWarning: false,
                });
              }}
              className={`px-5 py-2.5 rounded-full text-sm transition-colors ${
                darkMode
                  ? "bg-white/5 text-cream/60 hover:bg-white/10"
                  : "bg-navy/5 text-navy/50 hover:bg-navy/10"
              }`}
            >
              Write something else
            </button>
            <button
              onClick={() => navigate("/read")}
              className={`px-5 py-2.5 rounded-full text-sm transition-colors ${
                darkMode
                  ? "bg-sage-dark/15 text-sage-light hover:bg-sage-dark/25"
                  : "bg-sage/10 text-sage-dark hover:bg-sage/20"
              }`}
            >
              Read what others shared
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen px-6 pt-28 pb-20 transition-colors duration-300 ${
        darkMode ? "bg-charcoal" : "bg-cream"
      }`}
    >
      <div className="max-w-xl mx-auto animate-fade-in">
        <div className="text-center mb-12">
          <h1
            className={`font-serif text-2xl md:text-3xl mb-3 ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            You don't have to pretend here.
          </h1>
          <p
            className={`text-sm ${
              darkMode ? "text-cream/40" : "text-navy/40"
            }`}
          >
            No account. No identity. Just your words.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className={labelClass}>Title (optional)</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Give it a title if you want to"
              className={inputClass}
              maxLength={120}
            />
          </div>

          <div>
            <label className={labelClass}>
              What's on your mind? <span className="text-clay">*</span>
            </label>
            <textarea
              value={form.body}
              onChange={(e) => update("body", e.target.value)}
              placeholder="Say whatever you need to say..."
              className={`${inputClass} min-h-[180px] resize-y font-serif leading-relaxed`}
              required
            />
            <p
              className={`text-xs mt-1.5 text-right ${
                darkMode ? "text-warm-grey/30" : "text-navy/20"
              }`}
            >
              {form.body.length > 0 && `${form.body.length} / 5000`}
            </p>
          </div>

          <div>
            <label className={labelClass}>Category</label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className={inputClass}
            >
              <option value="">Choose one if it fits...</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Age range (optional)</label>
              <select
                value={form.ageRange}
                onChange={(e) => update("ageRange", e.target.value)}
                className={inputClass}
              >
                <option value="">Prefer not to say</option>
                {AGE_RANGES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Region (optional)</label>
              <select
                value={form.region}
                onChange={(e) => update("region", e.target.value)}
                className={inputClass}
              >
                <option value="">Prefer not to say</option>
                {UK_REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => update("contentWarning", !form.contentWarning)}
              className={`w-10 h-6 rounded-full transition-colors duration-200 relative ${
                form.contentWarning
                  ? "bg-clay"
                  : darkMode
                  ? "bg-white/10"
                  : "bg-navy/10"
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                  form.contentWarning ? "left-5" : "left-1"
                }`}
              />
            </button>
            <span
              className={`text-sm ${
                darkMode ? "text-cream/50" : "text-navy/50"
              }`}
            >
              Add content warning
            </span>
          </div>

          {error && (
            <p className="text-sm text-clay text-center">{error}</p>
          )}

          <div className="pt-4">
            <button
              type="submit"
              disabled={!form.body.trim() || submitting}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-medium transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed ${
                darkMode
                  ? "bg-sage-dark text-cream hover:bg-sage disabled:hover:bg-sage-dark"
                  : "bg-navy text-cream hover:bg-navy-light disabled:hover:bg-navy"
              }`}
            >
              {submitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Send size={16} />
              )}
              {submitting ? "Submitting..." : "Submit anonymously"}
            </button>
          </div>

          <p
            className={`text-xs text-center leading-relaxed ${
              darkMode ? "text-warm-grey/30" : "text-navy/20"
            }`}
          >
            All posts are reviewed before publishing. No data is stored about
            you. Your words are what matter.
          </p>
        </form>
      </div>
    </div>
  );
}
