import express from "express";

import {
  GetRobotsTxt,
  GetRobotsSettings,
  UpdateRobotsSettings,
} from "../../Controllers/Admin/RobotsController.js";

import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";

const router = express.Router();

// Public Robots.txt
router.get("/robots.txt", GetRobotsTxt);

// Admin - Get Robots Settings
router.get(
  "/api/admin/robots",
  authMiddleware,
  adminMiddleware,
  GetRobotsSettings,
);

// Admin - Update Robots Settings
router.put(
  "/api/admin/robots",
  authMiddleware,
  adminMiddleware,
  UpdateRobotsSettings,
);

export default router;
