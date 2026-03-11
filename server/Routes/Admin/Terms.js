import express from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import { addUpdateTerms, getTerms } from "../../Controllers/Admin/Terms.js";

const router = express.Router();

router.get("/all", authMiddleware, adminMiddleware, getTerms);
router.post("/add", authMiddleware, adminMiddleware, addUpdateTerms);

export default router;
