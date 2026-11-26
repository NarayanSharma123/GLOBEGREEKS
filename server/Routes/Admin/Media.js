import express from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import {
  getAllBlogsMedia,
  searchMediaByAdmin,
} from "../../Controllers/Admin/Media.js";

const router = express.Router();

router.get("/media", authMiddleware, adminMiddleware, getAllBlogsMedia);
router.get(
  "/media/search",
  authMiddleware,
  adminMiddleware,
  searchMediaByAdmin,
);

export default router;
