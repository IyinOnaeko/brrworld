import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { PenLine, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { CATEGORIES, CATEGORY_DESCRIPTIONS } from "../data/posts";
import PostCard from "../components/PostCard";

const POSTS_PER_PAGE = 6;

export default function ReadPage() {
  const { darkMode, posts, pagination, loading, loadPosts } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadPosts({ page, limit: POSTS_PER_PAGE, category: activeCategory });
  }, [page, activeCategory]);

  function setCategory(cat) {
    setSearchParams(cat === "All" ? {} : { category: cat });
    setPage(1);
  }

  const categoryDescription =
    activeCategory !== "All" ? CATEGORY_DESCRIPTIONS[activeCategory] : null;

  return (
    <div
      className={`min-h-screen px-6 pt-28 pb-20 transition-colors duration-300 ${
        darkMode ? "bg-charcoal" : "bg-cream"
      }`}
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 animate-fade-in">
          <h1
            className={`font-serif text-2xl md:text-3xl mb-3 ${
              darkMode ? "text-cream" : "text-navy"
            }`}
          >
            {activeCategory === "All"
              ? "You're not alone in this."
              : `"${activeCategory}"`}
          </h1>
          <p
            className={`text-sm max-w-lg mx-auto leading-relaxed ${
              darkMode ? "text-cream/40" : "text-navy/40"
            }`}
          >
            {categoryDescription ||
              "Real words from real people. No names. No judgement."}
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 overflow-x-auto pb-2 -mx-2 px-2">
          <div className="flex items-center gap-2 min-w-max">
            <button
              onClick={() => setCategory("All")}
              className={`text-xs px-3.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                activeCategory === "All"
                  ? darkMode
                    ? "bg-sage-dark/25 text-sage-light"
                    : "bg-sage/15 text-sage-dark"
                  : darkMode
                  ? "bg-white/5 text-warm-grey hover:bg-white/10"
                  : "bg-navy/5 text-navy/40 hover:bg-navy/10"
              }`}
            >
              All
            </button>
            {CATEGORIES.filter((c) => c !== "Other").map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`text-xs px-3.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap ${
                  activeCategory === cat
                    ? darkMode
                      ? "bg-sage-dark/25 text-sage-light"
                      : "bg-sage/15 text-sage-dark"
                    : darkMode
                    ? "bg-white/5 text-warm-grey hover:bg-white/10"
                    : "bg-navy/5 text-navy/40 hover:bg-navy/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2
              size={24}
              className={`animate-spin ${
                darkMode ? "text-sage-light/40" : "text-sage/40"
              }`}
            />
          </div>
        ) : posts.length > 0 ? (
          <div className="space-y-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p
              className={`font-serif text-lg mb-2 ${
                darkMode ? "text-cream/50" : "text-navy/40"
              }`}
            >
              Nothing here yet.
            </p>
            <p
              className={`text-sm mb-6 ${
                darkMode ? "text-cream/30" : "text-navy/25"
              }`}
            >
              Be the first to share in this space.
            </p>
            <Link
              to="/write"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-colors ${
                darkMode
                  ? "bg-sage-dark/15 text-sage-light hover:bg-sage-dark/25"
                  : "bg-sage/10 text-sage-dark hover:bg-sage/20"
              }`}
            >
              <PenLine size={14} />
              Write something
            </Link>
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className={`p-2 rounded-full transition-colors disabled:opacity-20 ${
                darkMode
                  ? "text-cream/50 hover:bg-white/5"
                  : "text-navy/40 hover:bg-navy/5"
              }`}
            >
              <ChevronLeft size={18} />
            </button>
            <span
              className={`text-xs ${
                darkMode ? "text-warm-grey/50" : "text-navy/30"
              }`}
            >
              {page} of {pagination.pages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
              disabled={page >= pagination.pages}
              className={`p-2 rounded-full transition-colors disabled:opacity-20 ${
                darkMode
                  ? "text-cream/50 hover:bg-white/5"
                  : "text-navy/40 hover:bg-navy/5"
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Floating Write Button */}
        <Link
          to="/write"
          className={`fixed bottom-8 right-8 flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium shadow-lg transition-all duration-200 z-40 ${
            darkMode
              ? "bg-sage-dark text-cream hover:bg-sage"
              : "bg-navy text-cream hover:bg-navy-light"
          }`}
        >
          <PenLine size={16} />
          <span className="hidden sm:inline">Write</span>
        </Link>
      </div>
    </div>
  );
}
