import express from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";
import {
  AddCategoryByAdmin,
  DeleteCategoryByAdmin,
  GetAllCategoriesByAdmin,
  GetSingleCategoryByAdmin,
  UpdateCategoryByAdmin,
} from "../../Controllers/Admin/Categories.js";

const router = express.Router();

router.post("/add", authMiddleware, adminMiddleware, AddCategoryByAdmin);

router.get("/", authMiddleware, adminMiddleware, GetAllCategoriesByAdmin);
router.get(
  "/:categoryId",
  authMiddleware,
  adminMiddleware,
  GetSingleCategoryByAdmin,
);

router.put(
  "/edit/:categoryId",
  authMiddleware,
  adminMiddleware,
  UpdateCategoryByAdmin,
);

router.delete(
  "/delete/:categoryId",
  authMiddleware,
  adminMiddleware,
  DeleteCategoryByAdmin,
);

export default router;
