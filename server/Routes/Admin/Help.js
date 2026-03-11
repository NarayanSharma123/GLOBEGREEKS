import express from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import { addUpdateHelpCenter, getHelp } from "../../Controllers/Admin/Help.js";

const router = express.Router();

router.get("/all", authMiddleware, adminMiddleware, getHelp);
router.post("/add", authMiddleware, adminMiddleware, addUpdateHelpCenter);

export default router;
