import express from "express";
import { getHelp } from "../Controllers/Help.js";

const router = express.Router();

router.get("/help-center", getHelp);

export default router;
