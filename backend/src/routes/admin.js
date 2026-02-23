import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma.js";
import { requireAdmin } from "../middleware/auth.js";

const router = Router();

// POST /api/admin/login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    const admin = await prisma.admin.findUnique({ where: { username } });
    if (!admin) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ token, username: admin.username });
  } catch (err) {
    console.error("POST /api/admin/login error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET /api/admin/stats
router.get("/stats", requireAdmin, async (req, res) => {
  try {
    const [pending, flagged, approved, rejected, total] = await Promise.all([
      prisma.post.count({ where: { status: "PENDING" } }),
      prisma.post.count({ where: { status: "FLAGGED" } }),
      prisma.post.count({ where: { status: "APPROVED" } }),
      prisma.post.count({ where: { status: "REJECTED" } }),
      prisma.post.count(),
    ]);

    const reactionCount = await prisma.reaction.count();

    res.json({ pending, flagged, approved, rejected, total, reactions: reactionCount });
  } catch (err) {
    console.error("GET /api/admin/stats error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET /api/admin/posts — moderation queue
router.get("/posts", requireAdmin, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 20));
    const status = req.query.status || "PENDING";

    const validStatuses = ["PENDING", "FLAGGED", "APPROVED", "REJECTED"];
    const where = {};
    if (validStatuses.includes(status)) {
      where.status = status;
    }

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: [
          { status: "asc" },
          { createdAt: "desc" },
        ],
        skip: (page - 1) * limit,
        take: limit,
        include: {
          _count: { select: { reactions: true } },
        },
      }),
      prisma.post.count({ where }),
    ]);

    res.json({
      posts,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error("GET /api/admin/posts error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// PATCH /api/admin/posts/:id — approve, reject, or flag
router.patch("/posts/:id", requireAdmin, async (req, res) => {
  try {
    const { status, moderatorNote } = req.body;
    const validStatuses = ["APPROVED", "REJECTED", "FLAGGED", "PENDING"];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const post = await prisma.post.findUnique({
      where: { id: req.params.id },
    });

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const updated = await prisma.post.update({
      where: { id: req.params.id },
      data: {
        status,
        moderatorNote: moderatorNote || post.moderatorNote,
      },
    });

    res.json(updated);
  } catch (err) {
    console.error("PATCH /api/admin/posts/:id error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// DELETE /api/admin/posts/:id
router.delete("/posts/:id", requireAdmin, async (req, res) => {
  try {
    await prisma.post.delete({ where: { id: req.params.id } });
    res.json({ message: "Post deleted" });
  } catch (err) {
    console.error("DELETE /api/admin/posts/:id error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
