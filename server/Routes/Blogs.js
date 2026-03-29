import express from "express";
import {
  addBlogs,
  getBlogs,
  getSearch,
  getSingleBlogData,
  toggleLike,
  views,
} from "../Controllers/Blogs.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authOptional } from "../middleware/authOptional.js";

const router = express.Router();

router.post("/add", addBlogs);
router.get("/", getBlogs);
router.get("/search", getSearch);
router.get("/:slug", authOptional, getSingleBlogData);
router.post("/:id/like", authMiddleware, toggleLike);
router.post("/:id/view", authOptional, views);

export default router;
