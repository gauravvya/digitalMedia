const express = require("express");
const { createNews, getNews, searchNews } = require("../controllers/newsController");

const router = express.Router();

router.post("/", createNews);
router.get("/", getNews);
router.get("/search", searchNews);

module.exports = router;
