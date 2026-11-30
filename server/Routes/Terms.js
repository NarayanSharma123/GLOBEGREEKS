import express from "express";
import { getTerms } from "../Controllers/Terms.js";

const router = express.Router();

router.get("/terms", getTerms);

export default router;
