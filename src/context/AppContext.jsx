import { createContext, useContext, useState, useEffect } from "react";
import { SAMPLE_POSTS, DAILY_REFLECTIONS } from "../data/posts";
import * as api from "../lib/api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [apiAvailable, setApiAvailable] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("brr-dark-mode");
      if (saved !== null) return JSON.parse(saved);
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const dailyReflection =
    DAILY_REFLECTIONS[
      Math.floor(
        (Date.now() / (1000 * 60 * 60 * 24)) % DAILY_REFLECTIONS.length
      )
    ];

  useEffect(() => {
    localStorage.setItem("brr-dark-mode", JSON.stringify(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  async function loadPosts({ page = 1, limit = 10, category } = {}) {
    setLoading(true);
    try {
      const data = await api.fetchPosts({ page, limit, category });
      setPosts(data.posts);
      setPagination(data.pagination);
      setApiAvailable(true);
    } catch {
      setApiAvailable(false);
      const filtered =
        category && category !== "All"
          ? SAMPLE_POSTS.filter((p) => p.category === category)
          : SAMPLE_POSTS;
      const start = (page - 1) * limit;
      setPosts(filtered.slice(start, start + limit));
      setPagination({
        page,
        limit,
        total: filtered.length,
        pages: Math.ceil(filtered.length / limit),
      });
    } finally {
      setLoading(false);
    }
  }

  async function submitPost(post) {
    if (!apiAvailable) {
      const newPost = {
        id: Date.now().toString(),
        ...post,
        reactions: { relate: 0, thankYou: 0, hearYou: 0 },
        createdAt: new Date().toISOString(),
      };
      setPosts((prev) => [newPost, ...prev]);
      return { message: "Your words have been received.", id: newPost.id };
    }
    return api.submitPost(post);
  }

  async function addReaction(postId, type) {
    if (!apiAvailable) {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, reactions: { ...p.reactions, [type]: p.reactions[type] + 1 } }
            : p
        )
      );
      return;
    }

    try {
      const data = await api.addReaction(postId, type);
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, reactions: data.reactions } : p))
      );
    } catch (err) {
      if (err.response?.status === 409) return;
      throw err;
    }
  }

  return (
    <AppContext.Provider
      value={{
        posts,
        pagination,
        loading,
        apiAvailable,
        loadPosts,
        submitPost,
        addReaction,
        darkMode,
        setDarkMode,
        dailyReflection,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
