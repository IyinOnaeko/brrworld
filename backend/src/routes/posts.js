import { Router } from "express";
import prisma from "../lib/prisma.js";
import { analyseContent } from "../middleware/moderate.js";

const router = Router();

const VALID_CATEGORIES = [
  "I feel nothing",
  "I resent the people I care for",
  "I'm high-functioning but exhausted",
  "I don't think I deserve help",
  "I drink more than people realise",
  "I survived, but I'm not okay",
  "I'm scared I ruined my life",
  "Grief nobody sees",
  "Loneliness in a crowd",
  "Other",
];

// GET /api/posts — approved posts, paginated
router.get("/", async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(20, Math.max(1, parseInt(req.query.limit) || 10));
    const category = req.query.category;

    const where = { status: "APPROVED" };
    if (category && VALID_CATEGORIES.includes(category)) {
      where.category = category;
    }

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          title: true,
          body: true,
          category: true,
          ageRange: true,
          region: true,
          contentWarning: true,
          createdAt: true,
          reactions: {
            select: { type: true },
          },
        },
      }),
      prisma.post.count({ where }),
    ]);

    const formatted = posts.map((post) => ({
      ...post,
      reactions: {
        relate: post.reactions.filter((r) => r.type === "RELATE").length,
        thankYou: post.reactions.filter((r) => r.type === "THANK_YOU").length,
        hearYou: post.reactions.filter((r) => r.type === "HEAR_YOU").length,
      },
    }));

    res.json({
      posts: formatted,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    console.error("GET /api/posts error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET /api/posts/:id — single approved post
router.get("/:id", async (req, res) => {
  try {
    const post = await prisma.post.findFirst({
      where: { id: req.params.id, status: "APPROVED" },
      select: {
        id: true,
        title: true,
        body: true,
        category: true,
        ageRange: true,
        region: true,
        contentWarning: true,
        createdAt: true,
        reactions: {
          select: { type: true },
        },
      },
    });

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    res.json({
      ...post,
      reactions: {
        relate: post.reactions.filter((r) => r.type === "RELATE").length,
        thankYou: post.reactions.filter((r) => r.type === "THANK_YOU").length,
        hearYou: post.reactions.filter((r) => r.type === "HEAR_YOU").length,
      },
    });
  } catch (err) {
    console.error("GET /api/posts/:id error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// POST /api/posts — submit anonymous post
router.post("/", async (req, res) => {
  try {
    const { title, body, category, ageRange, region, contentWarning } = req.body;

    if (!body || typeof body !== "string" || body.trim().length < 10) {
      return res
        .status(400)
        .json({ error: "Please write at least 10 characters" });
    }

    if (body.length > 5000) {
      return res
        .status(400)
        .json({ error: "Post is too long (max 5000 characters)" });
    }

    const validCategory =
      category && VALID_CATEGORIES.includes(category) ? category : "Other";

    const analysis = analyseContent(body);
    const titleAnalysis = title ? analyseContent(title) : { highRisk: false, spam: false, patterns: [] };

    let status = "PENDING";
    let moderatorNote = null;

    if (analysis.highRisk || titleAnalysis.highRisk) {
      status = "FLAGGED";
      moderatorNote = `Auto-flagged: high-risk content detected [${[...analysis.patterns, ...titleAnalysis.patterns].join(", ")}]`;
    } else if (analysis.spam || titleAnalysis.spam) {
      status = "FLAGGED";
      moderatorNote = `Auto-flagged: potential spam detected [${[...analysis.patterns, ...titleAnalysis.patterns].join(", ")}]`;
    }

    const post = await prisma.post.create({
      data: {
        title: title ? title.trim().slice(0, 120) : null,
        body: body.trim(),
        category: validCategory,
        ageRange: ageRange || null,
        region: region || null,
        contentWarning: Boolean(contentWarning),
        status,
        moderatorNote,
      },
      select: { id: true, status: true, createdAt: true },
    });

    res.status(201).json({
      message: "Your words have been received. They'll be reviewed gently before being shared.",
      id: post.id,
    });
  } catch (err) {
    console.error("POST /api/posts error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
