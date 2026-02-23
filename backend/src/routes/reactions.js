import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

const VALID_TYPES = {
  relate: "RELATE",
  thankYou: "THANK_YOU",
  hearYou: "HEAR_YOU",
};

// POST /api/posts/:id/reactions
router.post("/:id/reactions", async (req, res) => {
  try {
    const { type } = req.body;
    const sessionId = req.headers["x-session-id"];

    if (!sessionId) {
      return res.status(400).json({ error: "Session ID required" });
    }

    if (!type || !VALID_TYPES[type]) {
      return res.status(400).json({ error: "Invalid reaction type" });
    }

    const post = await prisma.post.findFirst({
      where: { id: req.params.id, status: "APPROVED" },
    });

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const existing = await prisma.reaction.findUnique({
      where: {
        postId_sessionId_type: {
          postId: req.params.id,
          sessionId,
          type: VALID_TYPES[type],
        },
      },
    });

    if (existing) {
      return res.status(409).json({ error: "Already reacted" });
    }

    await prisma.reaction.create({
      data: {
        type: VALID_TYPES[type],
        postId: req.params.id,
        sessionId,
      },
    });

    const counts = await prisma.reaction.groupBy({
      by: ["type"],
      where: { postId: req.params.id },
      _count: true,
    });

    const reactions = { relate: 0, thankYou: 0, hearYou: 0 };
    for (const c of counts) {
      if (c.type === "RELATE") reactions.relate = c._count;
      if (c.type === "THANK_YOU") reactions.thankYou = c._count;
      if (c.type === "HEAR_YOU") reactions.hearYou = c._count;
    }

    res.json({ reactions });
  } catch (err) {
    console.error("POST /api/posts/:id/reactions error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
