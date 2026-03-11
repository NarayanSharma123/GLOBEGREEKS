import express from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import { TotalLikes } from "../../Controllers/Admin/TotalLikes.js";

const router = express.Router();

router.get("/total-likes", authMiddleware, adminMiddleware, TotalLikes);

export default router;
