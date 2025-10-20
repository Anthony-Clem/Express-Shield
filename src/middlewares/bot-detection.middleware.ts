import { Request, Response, NextFunction } from "express";

// List of known bot User-Agent keywords
const botUserAgents = [
  "bot",
  "crawler",
  "spider",
  "curl",
  "wget",
  "python-requests",
  "scrapy",
  //"postman", <-- Enable after testing with postman
];

export const botDetection = (req: Request, res: Response, next: NextFunction) => {
  const userAgent = req.headers["user-agent"]?.toLowerCase() || "";

  // Check if User-Agent matches any known bot keyword
  if (botUserAgents.some((bot) => userAgent.includes(bot))) {
    return res.status(403).json({
      error: "Access denied: bot traffic detected",
    });
  }

  // Optional: block requests missing User-Agent
  if (!req.headers["user-agent"]) {
    return res.status(403).json({
      error: "Access denied: User-Agent header required",
    });
  }

  next(); // pass legitimate requests
};
