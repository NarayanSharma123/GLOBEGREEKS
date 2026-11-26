import express from "express";
import {
  deleteAccount,
  GetUserDataByAdmin,
  SearchUserByAdmin,
  UpdateUserDataByAdmin,
  UserGrowthChart,
  UserGrowthChartbyDay,
} from "../../Controllers/Admin/Users.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { adminMiddleware } from "../../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/users", authMiddleware, adminMiddleware, GetUserDataByAdmin);
router.get("/search", authMiddleware, adminMiddleware, SearchUserByAdmin);

router.get(
  "/users/growth-chart/day",
  authMiddleware,
  adminMiddleware,
  UserGrowthChartbyDay,
);
router.get(
  "/users/growth-chart/month",
  authMiddleware,
  adminMiddleware,
  UserGrowthChart,
);

router.put(
  "/user/edit/:id",
  authMiddleware,
  adminMiddleware,
  UpdateUserDataByAdmin,
);
router.delete(
  "/user/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteAccount,
);

export default router;
