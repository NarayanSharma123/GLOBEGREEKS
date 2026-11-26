import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getTerms } from "../Controllers/Terms.js";

const router = express.Router();

router.get("/terms", authMiddleware, getTerms);

export default router;
 