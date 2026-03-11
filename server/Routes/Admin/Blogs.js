import express from "express";
import {
  addBlogsByAdmin,
  BlogCategoryCountChart,
  deleteBlogsByAdmin,
  GetBlog_DashboardSummary,
  GetBlogsByAdmin,
  updateBlogByAdmin,
} from "../../Controllers/Admin/Blogs.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import uploads from "../../middleware/multer.js";

const router = express.Router();

router.get("/all", authMiddleware, adminMiddleware, GetBlogsByAdmin);
router.get(
  "/category-stats",
  authMiddleware,
  adminMiddleware,
  BlogCategoryCountChart,
);
router.get(
  "/dashboard-summary",
  authMiddleware,
  adminMiddleware,
  GetBlog_DashboardSummary,
);
router.post(
  "/add",
  authMiddleware,
  adminMiddleware,
  uploads.single("img"),
  addBlogsByAdmin,
);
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
