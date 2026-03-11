import express from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import { TotalViews } from "../../Controllers/Admin/TotalViews.js";

const router = express.Router();

router.get("/total-views", authMiddleware, adminMiddleware, TotalViews);

export default router;
