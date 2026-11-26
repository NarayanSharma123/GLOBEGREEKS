import express from "express";
import {
  getSEOSettings,
  updateSEOSettings,
} from "../../Controllers/Admin/SEOSettings.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import uploads from "../../middleware/multer.js";

const router = express.Router();

router.get("/", authMiddleware, adminMiddleware, getSEOSettings);
router.put(
  "/",
  authMiddleware,
  adminMiddleware,
  uploads.single("img"),
  updateSEOSettings,
);

export default router;
