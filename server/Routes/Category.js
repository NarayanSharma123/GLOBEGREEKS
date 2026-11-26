import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authOptional } from "../middleware/authOptional.js";
import { GetAllCategories } from "../Controllers/Category.js";

const router = express.Router();
router.get(
  "/all",
  authMiddleware,
  GetAllCategories,
);

export default router;
