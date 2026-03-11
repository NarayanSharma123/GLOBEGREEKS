import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getHelp } from "../Controllers/Help.js";

const router = express.Router();

router.get("/help-center", authMiddleware, getHelp);

export default router;
