import express from "express";
import { addComment, getAllComments } from "../Controllers/Comments.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:id/add", authMiddleware, addComment);
router.get("/:id", authMiddleware, getAllComments);

export default router;
