const News = require("../models/News");
const asyncHandler = require("../middleware/asyncHandler");
const { sendSuccess } = require("../utils/response");

// @desc    Create a new news article
// @route   POST /api/news
// @access  Public
const createNews = asyncHandler(async (req, res) => {
  const { title, content, category } = req.body;

  if (!title || !content || !category) {
    return res.status(400).json({
      success: false,
      message: "Title, content, and category are required",
    });
  }

  const news = await News.create({ title, content, category });
  sendSuccess(res, 201, news, "News created successfully");
});

// @desc    Get all news articles
// @route   GET /api/news
// @access  Public
const getNews = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;
  const search = req.query.q || "";

  const query = search
    ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } },
          { category: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const [items, total] = await Promise.all([
    News.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    News.countDocuments(query),
  ]);

  sendSuccess(res, 200, {
    news: items,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  }, "News fetched successfully");
});

// @desc    Search news by keyword
// @route   GET /api/news/search
// @access  Public
const searchNews = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(400).json({
      success: false,
      message: "Search query is required",
    });
  }

  const results = await News.find({
    $or: [
      { title: { $regex: q, $options: "i" } },
      { content: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } },
    ],
  }).sort({ createdAt: -1 });

  sendSuccess(res, 200, results, "Search completed successfully");
});

module.exports = { createNews, getNews, searchNews };
