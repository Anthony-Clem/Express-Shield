// src/middlewares/ipBlocklist.ts
import { Request, Response, NextFunction } from "express";

// Blacklist can now store IPs with optional expiry timestamps
interface BlacklistEntry {
  expiresAt: number | null; // timestamp in ms, null = permanent
}

const blacklist = new Map<string, BlacklistEntry>();

const whitelist = new Set([
  "127.0.0.1", // localhost
]);

// Function to add temporary IP
export const addTemporaryIP = (ip: string, durationMs: number) => {
  const expiresAt = Date.now() + durationMs;
  blacklist.set(ip, { expiresAt });
  console.info(`[IP BLOCK] ${ip} temporarily blocked for ${durationMs / 1000}s`);
};

// Clean expired IPs every minute
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of blacklist.entries()) {
    if (entry.expiresAt && entry.expiresAt <= now) {
      blacklist.delete(ip);
      console.info(`[IP BLOCK] ${ip} removed from temporary blacklist`);
    }
  }
}, 60_000); // every 60 seconds

export const ipBlocklist = (req: Request, res: Response, next: NextFunction) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";

  if (whitelist.has(ip)) return next();

  const entry = blacklist.get(ip);
  if (entry) {
    return res.status(403).json({
      error: "Access denied: your IP is blacklisted",
    });
  }

  next();
};

export { blacklist };
