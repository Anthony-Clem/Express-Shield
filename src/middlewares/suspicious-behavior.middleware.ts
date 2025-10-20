import { Request, Response, NextFunction } from "express";
import { addTemporaryIP } from "./ip-block-list.middleware";

interface RequestRecord {
  timestamps: number[];
}

// Track requests per IP in memory
const ipRequestLog: Map<string, RequestRecord> = new Map();

// Config
const BURST_THRESHOLD = 20; // max requests
const BURST_WINDOW_MS = 10 * 1000; // 10 seconds
const TEMP_BLOCK_MS = 15 * 60 * 1000; // block for 15 min

export const suspiciousBehavior = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const now = Date.now();

  if (!ipRequestLog.has(ip)) {
    ipRequestLog.set(ip, { timestamps: [] });
  }

  const record = ipRequestLog.get(ip)!;

  // Add current timestamp
  record.timestamps.push(now);

  // Remove timestamps outside the window
  record.timestamps = record.timestamps.filter((ts) => ts > now - BURST_WINDOW_MS);

  // Check burst threshold
  if (record.timestamps.length > BURST_THRESHOLD) {
    console.warn(`[BOT DETECTED] IP ${ip} exceeded burst threshold`);
    addTemporaryIP(ip, TEMP_BLOCK_MS);
    record.timestamps = []; // reset
    return res.status(429).json({
      error: "Suspicious behavior detected. Temporarily blocked.",
    });
  }

  // Optional: suspicious paths (scanners)
  const suspiciousPaths = ["/.env", "/admin.php", "/config.json"];
  if (suspiciousPaths.includes(req.path)) {
    console.warn(`[SUSPICIOUS PATH] IP ${ip} accessed ${req.path}`);
    addTemporaryIP(ip, TEMP_BLOCK_MS);
    return res.status(403).json({
      error: "Access denied: suspicious request path",
    });
  }

  next();
};
