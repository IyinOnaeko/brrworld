import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

function getSessionId() {
  let id = localStorage.getItem("brr-session-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("brr-session-id", id);
  }
  return id;
}

api.interceptors.request.use((config) => {
  config.headers["X-Session-Id"] = getSessionId();

  const token = localStorage.getItem("brr-admin-token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Public
export async function fetchPosts({ page = 1, limit = 10, category } = {}) {
  const params = { page, limit };
  if (category && category !== "All") params.category = category;
  const { data } = await api.get("/posts", { params });
  return data;
}

export async function fetchPost(id) {
  const { data } = await api.get(`/posts/${id}`);
  return data;
}

export async function submitPost(post) {
  const { data } = await api.post("/posts", post);
  return data;
}

export async function addReaction(postId, type) {
  const { data } = await api.post(`/posts/${postId}/reactions`, { type });
  return data;
}

// Admin
export async function adminLogin(username, password) {
  const { data } = await api.post("/admin/login", { username, password });
  localStorage.setItem("brr-admin-token", data.token);
  return data;
}

export async function adminLogout() {
  localStorage.removeItem("brr-admin-token");
}

export async function fetchAdminStats() {
  const { data } = await api.get("/admin/stats");
  return data;
}

export async function fetchAdminPosts({ page = 1, limit = 20, status = "PENDING" } = {}) {
  const { data } = await api.get("/admin/posts", { params: { page, limit, status } });
  return data;
}

export async function moderatePost(id, status, moderatorNote) {
  const { data } = await api.patch(`/admin/posts/${id}`, { status, moderatorNote });
  return data;
}

export async function deletePost(id) {
  const { data } = await api.delete(`/admin/posts/${id}`);
  return data;
}

export function isAdminLoggedIn() {
  return Boolean(localStorage.getItem("brr-admin-token"));
}

export default api;
