# Express Shield

**Express Shield** is a lightweight security middleware suite for Express.js applications. It
provides protection against common backend attacks such as bots, abusive traffic, and suspicious
behaviors.

---

## Features

### 1. Rate Limiting

- Limits the number of requests per IP to prevent abuse.
- Logs IPs that exceed limits to the console.
- Supports replacing the default in-memory store with **Redis** for distributed environments.
- Temporarily blocks IPs that violate the limit.

### 2. Bot Detection

- Detects automated traffic based on **User-Agent headers**.
- Blocks known bot keywords (e.g., `curl`, `wget`, `scrapy`, `postman`).
- Blocks requests with missing `User-Agent` headers.

### 3. IP Blacklist / Whitelist

- Maintains a **whitelist** of trusted IPs.
- Maintains a **blacklist** of blocked IPs.
- Supports **temporary blocks** for misbehaving IPs.
- Logs blocked IPs for monitoring.

### 4. Suspicious Behavior Detection

- Detects **burst requests** (too many requests in a short time).
- Detects access to **suspicious paths** (e.g., `/.env`, `/admin.php`).
- Temporarily blocks IPs exhibiting suspicious behavior.
- Logs suspicious activity to the console.

### 6. Security Headers (Helmet)

- Protects against XSS, clickjacking, MIME sniffing, and other attacks.
- Supports Content Security Policy (CSP) configuration.
- Can be enabled for production environments to improve backend security.

---

## Installation

```bash
git clone https://github.com/your-username/express-shield.git
cd express-shield
npm install
```
