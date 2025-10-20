import "dotenv/config";

import express, { type Request, type Response, type NextFunction } from "express";
import helmet from "helmet";
import { rateLimiter } from "./middlewares/rate-limiter.middleware";
import { botDetection } from "./middlewares/bot-detection.middleware";
import { securityHeaders } from "./middlewares/security-headers.middleware";
import { ipBlocklist } from "./middlewares/ip-block-list.middleware";
import { suspiciousBehavior } from "./middlewares/suspicious-behavior.middleware";

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(securityHeaders());
app.use(rateLimiter);
app.use(botDetection);
app.use(ipBlocklist);
app.use(suspiciousBehavior);

// simple healthcheck
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// example protected route placeholder
app.get("/protected", (req: Request, res: Response) => {
  res.json({ message: "This route will be protected by middlewares later." });
});

// central error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(err?.status || 500).json({ error: err?.message || "Internal Server Error" });
});

export default app;
