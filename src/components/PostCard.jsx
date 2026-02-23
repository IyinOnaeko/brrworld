import { useState } from "react";
import { Heart, MessageCircleHeart, Ear, AlertTriangle } from "lucide-react";
import { useApp } from "../context/AppContext";

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function formatCount(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return n.toString();
}

export default function PostCard({ post }) {
  const { addReaction, darkMode } = useApp();
  const [reacted, setReacted] = useState({});
  const [localReactions, setLocalReactions] = useState(post.reactions);
  const [showContent, setShowContent] = useState(!post.contentWarning);

  async function handleReact(type) {
    if (reacted[type]) return;
    setReacted((prev) => ({ ...prev, [type]: true }));
    setLocalReactions((prev) => ({ ...prev, [type]: prev[type] + 1 }));

    try {
      await addReaction(post.id, type);
    } catch {
      setReacted((prev) => ({ ...prev, [type]: false }));
      setLocalReactions((prev) => ({ ...prev, [type]: prev[type] - 1 }));
    }
  }

  const reactions = [
    { type: "relate", label: "I relate", icon: Heart },
    { type: "thankYou", label: "Thank you", icon: MessageCircleHeart },
    { type: "hearYou", label: "I hear you", icon: Ear },
  ];

  return (
    <article
      className={`rounded-2xl p-6 md:p-8 transition-all duration-300 ${
        darkMode
          ? "bg-charcoal-light/50 border border-white/5"
          : "bg-white/60 border border-navy/5 shadow-sm"
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <span
          className={`text-xs px-3 py-1 rounded-full ${
            darkMode
              ? "bg-sage-dark/15 text-sage-light"
              : "bg-sage/10 text-sage-dark"
          }`}
        >
          {post.category}
        </span>
        <span
          className={`text-xs shrink-0 ${
            darkMode ? "text-warm-grey/50" : "text-navy/30"
          }`}
        >
          {timeAgo(post.createdAt)}
        </span>
      </div>

      {post.title && (
        <h3
          className={`font-serif text-lg mb-3 ${
            darkMode ? "text-cream" : "text-navy"
          }`}
        >
          {post.title}
        </h3>
      )}

      {post.contentWarning && !showContent ? (
        <div className="text-center py-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <AlertTriangle
              size={16}
              className={darkMode ? "text-clay-light" : "text-clay"}
            />
            <span
              className={`text-sm ${
                darkMode ? "text-clay-light" : "text-clay"
              }`}
            >
              Content warning
            </span>
          </div>
          <button
            onClick={() => setShowContent(true)}
            className={`text-sm px-4 py-2 rounded-full transition-colors ${
              darkMode
                ? "bg-white/5 text-cream/60 hover:bg-white/10"
                : "bg-navy/5 text-navy/50 hover:bg-navy/10"
            }`}
          >
            Show post
          </button>
        </div>
      ) : (
        <p
          className={`font-serif text-base leading-relaxed mb-6 ${
            darkMode ? "text-cream/80" : "text-navy/80"
          }`}
        >
          {post.body}
        </p>
      )}

      {(showContent || !post.contentWarning) && (
        <>
          <div
            className={`flex items-center gap-3 text-xs mb-5 ${
              darkMode ? "text-warm-grey/40" : "text-navy/25"
            }`}
          >
            {post.ageRange && post.ageRange !== "Prefer not to say" && (
              <span>{post.ageRange}</span>
            )}
            {post.region && post.region !== "Prefer not to say" && (
              <>
                <span>&middot;</span>
                <span>{post.region}</span>
              </>
            )}
          </div>

          <div
            className={`flex items-center gap-2 flex-wrap pt-4 border-t ${
              darkMode ? "border-white/5" : "border-navy/5"
            }`}
          >
            {reactions.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                onClick={() => handleReact(type)}
                className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-full transition-all duration-200 ${
                  reacted[type]
                    ? darkMode
                      ? "bg-sage-dark/25 text-sage-light"
                      : "bg-sage/15 text-sage-dark"
                    : darkMode
                    ? "bg-white/5 text-warm-grey hover:bg-white/10"
                    : "bg-navy/5 text-navy/40 hover:bg-navy/10"
                }`}
              >
                <Icon size={13} />
                <span>{label}</span>
                <span
                  className={`ml-0.5 ${
                    darkMode ? "text-warm-grey/40" : "text-navy/25"
                  }`}
                >
                  {formatCount(localReactions[type])}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </article>
  );
}
