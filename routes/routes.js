import express from "express";
import { createShortUrl, redirectUrl } from "../controller/shorturl.js";

const router = express.Router();

router.post("/shorten", createShortUrl);
router.get("/:shorturl", redirectUrl);

export default router;