import express from "express";

import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";

import {
  GetSitemap,
  GetSitemapStats,
} from "../../Controllers/Admin/SitemapController.js";

const router = express.Router();

// Public Sitemap for Google
router.get("/sitemap.xml", GetSitemap);

// Admin Sitemap Statistics
router.get(
  "/api/admin/sitemap/stats",
  authMiddleware,
  adminMiddleware,
  GetSitemapStats,
);

export default router;
