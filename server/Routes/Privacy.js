import express from "express";
import { getPrivacyPolicy } from "../Controllers/Privacy.js";

const router = express.Router();

router.get("/privacy-policy", getPrivacyPolicy);

export default router;
