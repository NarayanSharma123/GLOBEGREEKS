import express from "express";
import { getPrivacyPolicy } from "../Controllers/Privacy.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/privacy-policy", authMiddleware, getPrivacyPolicy);

export default router;
