import express from "express";
import {
  deleteBlogsByAdmin,
  GetBlog_DashboardSummary,
  GetBlogsByAdmin,
  GetSingleBlogsByAdmin,
  SearchBlogsByAdmin,
  updateBlogByAdmin,
} from "../../Controllers/Admin/Blogs.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import uploads from "../../middleware/multer.js";

const router = express.Router();

router.get("/all", authMiddleware, adminMiddleware, GetBlogsByAdmin);
router.get("/search", authMiddleware, adminMiddleware, SearchBlogsByAdmin);
router.get(
  "/dashboard-summary",
  authMiddleware,
  adminMiddleware,
  GetBlog_DashboardSummary,
);
router.get("/:id", authMiddleware, adminMiddleware, GetSingleBlogsByAdmin);

router.put(
  "/edit/:id",
  authMiddleware,
  adminMiddleware,
  uploads.single("img"),
  updateBlogByAdmin,
);
router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteBlogsByAdmin,
);

export default router;
