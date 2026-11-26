import express from "express";
import {
  getBlogs,
  GetCategoryCount,
  GetPopularTags,
  getSearch,
  getBlogsByUser,
  getSingleBlogData,
  toggleLike,
  views,
  addBlogByUser,
  GetAllLikesCountForUser,
  GetAllViewsCountForUser,
  UpdateBlogByUser,
  DeleteBlogByUser,
} from "../Controllers/Blogs.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authOptional } from "../middleware/authOptional.js";
import uploads from "../middleware/multer.js";

const router = express.Router();

router.post("/user/add", authMiddleware, uploads.single("img"), addBlogByUser);

router.put(
  "/user/edit/:id",
  authMiddleware,
  uploads.single("img"),
  UpdateBlogByUser,
);

router.delete("/user/delete/:id", authMiddleware, DeleteBlogByUser);

router.get(
  "/user/:userId/total-likes",
  authMiddleware,
  GetAllLikesCountForUser,
);

router.get(
  "/user/:userId/total-views",
  authMiddleware,
  GetAllViewsCountForUser,
);

router.get("/", getBlogs);
router.get("/search", getSearch);
router.get("/popular-tags", GetPopularTags);
router.get("/category-count", GetCategoryCount);
router.get("/user/:userId", authMiddleware, getBlogsByUser);
router.get("/:slug", authOptional, getSingleBlogData);
router.post("/:id/like", authMiddleware, toggleLike);
router.post("/:id/view", authOptional, views);

export default router;
