import express from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import {
  addUpdatePrivacyPolicy,
  getPrivacyPolicy,
} from "../../Controllers/Admin/Privacy.js";

const router = express.Router();

router.get("/all", authMiddleware, adminMiddleware, getPrivacyPolicy);
router.post("/add", authMiddleware, adminMiddleware, addUpdatePrivacyPolicy);

export default router;
