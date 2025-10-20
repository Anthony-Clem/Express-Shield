import rateLimit, { RateLimitRequestHandler } from "express-rate-limit";
import { addTemporaryIP } from "./ip-block-list.middleware";

// Config: block IP for 30 minutes on violation
const TEMP_BLOCK_DURATION = 30 * 60 * 1000; // 30 minutes

// In-memory store (default) — for production, users can replace with Redis
export const rateLimiter: RateLimitRequestHandler = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    error: "Too many requests from this IP, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,

  // Custom handler for rate limit violations
  handler: (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    console.warn(`[RATE LIMIT] IP ${ip} exceeded request limit!`);

    addTemporaryIP(ip, TEMP_BLOCK_DURATION);

    res.status(429).json({
      error: "Too many requests from this IP, please try again later.",
    });
  },
});
