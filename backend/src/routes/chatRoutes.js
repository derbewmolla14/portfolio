import { Router } from "express";
import rateLimit from "express-rate-limit";
import { postChat } from "../controllers/chatController.js";

const router = Router();

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many chat requests. Please try again in a few minutes." },
});

router.post("/", chatLimiter, postChat);

export default router;

