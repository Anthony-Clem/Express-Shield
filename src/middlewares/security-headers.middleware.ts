import helmet from "helmet";

export const securityHeaders = () => {
  return helmet({
    // Prevents browsers from guessing content types
    xContentTypeOptions: true,

    // Prevents clickjacking
    frameguard: { action: "deny" },

    // XSS filter
    xssFilter: true,

    // Hides X-Powered-By
    hidePoweredBy: true,

    // HTTP Strict Transport Security
    hsts: {
      maxAge: 31536000, // 1 year
      includeSubDomains: true,
      preload: true,
    },

    // Cross-Origin Resource Policy
    crossOriginResourcePolicy: { policy: "same-origin" },

    // Optional: Content Security Policy (CSP)
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        upgradeInsecureRequests: [],
      },
    },
  });
};
