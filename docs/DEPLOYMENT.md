# 🐳 Self-Hosting & Production Deployment Guide

This guide covers how to deploy **FootyMetrics** to production on Linux servers, Docker containers, Cloud Run, and PM2 process managers.

---

## 🏗 Containerized Deployment (Docker & Docker Compose)

The repository includes a production-ready, multi-stage `Dockerfile` and `docker-compose.yml` for self-hosted Linux VPS (Ubuntu, Debian, CentOS, AlmaLinux, AWS EC2, DigitalOcean, Hetzner) and local Docker testing.

### 📄 Dockerfile

The multi-stage Alpine build ensures minimal container footprint (~180MB) and hardened non-root execution:

```dockerfile
# Stage 1: Build & Bundle
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci || npm install

COPY . .

RUN npm run build

# Stage 2: Production runtime stage
FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package*.json ./
RUN npm install --omit=dev --ignore-scripts

COPY --from=builder /app/dist ./dist

# Non-root user for security
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/health || exit 1

CMD ["node", "dist/server.cjs"]
```

---

### 🐙 docker-compose.yml

```yaml
version: '3.8'

services:
  footymetrics:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: footymetrics_app
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
      - GEMINI_API_KEY=${GEMINI_API_KEY:-}
    env_file:
      - path: .env
        required: false
    healthcheck:
      test: ["CMD", "wget", "--no-verbose", "--tries=1", "--spider", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 5s
      retries: 3
      start_period: 10s
```

To launch with Docker Compose:
```bash
# 1. Start the container in detached mode
docker compose up -d --build

# 2. View running container logs
docker compose logs -f footymetrics

# 3. Verify health & API readiness
curl -s http://localhost:3000/api/health
curl -s http://localhost:3000/api/fixtures/verification-status
```

---

## 🐧 Bare-Metal Linux Deployment (PM2 + Nginx)

If deploying directly on a Linux VPS (e.g. DigitalOcean, AWS EC2, Linode, Hetzner):

### 1. Install PM2 Globally
```bash
sudo npm install -g pm2
```

### 2. Build the Application
```bash
cd /var/www/FootyMetrics
npm ci
npm run build
```

### 3. Start Application with PM2
```bash
pm2 start dist/server.cjs --name "footymetrics" --env production
pm2 save
pm2 startup
```

---

### 🌐 Nginx Reverse Proxy & SSL Setup

Configure Nginx to proxy port `80` / `443` to `http://127.0.0.1:3000`:

`/etc/nginx/sites-available/footymetrics`

```nginx
server {
    listen 80;
    server_name footymetrics.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site & SSL via Certbot:
```bash
sudo ln -s /etc/nginx/sites-available/footymetrics /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Issue free Let's Encrypt SSL certificate
sudo certbot --nginx -d footymetrics.yourdomain.com
```

---

## ☁️ Google Cloud Run Deployment

Deploy directly using Google Cloud SDK:

```bash
# Build & submit container image
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/footymetrics-app

# Deploy to Cloud Run
gcloud run deploy footymetrics-app \
  --image gcr.io/YOUR_PROJECT_ID/footymetrics-app \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 3000 \
  --set-env-vars GEMINI_API_KEY="your_api_key_here"
```

---

## 🗺️ Production Request & Caching Flow

```mermaid
flowchart LR
    User["Client Browser"] -->|"HTTPS"| Proxy["Nginx / Cloud Run<br/>TLS Termination"]
    Proxy -->|"GET /assets/*"| Assets["Express Static Server<br/>Cache-Control: immutable (1 year)"]
    Proxy -->|"GET /api/*"| Zlib["Native zlib Middleware<br/>Brotli (br) / Gzip Compression"]
    Zlib --> API["Express API + SWR Headers<br/>(max-age=60..300s)"]
    API --> Cache["In-Memory Verified TTL Cache<br/>(60s Auto-Refresh Loop)"]
    Cache -->|"Parallel Sync"| ESPN["Official ESPN API<br/>(Top 7 Leagues)"]
    API -->|"POST /api/analyze/:id<br/>(Verified-ID Gated)"| Gemini["Gemini Flash SDK<br/>+ Report Cache"]
```

### Built-In Production Performance Features
- **Zero-Dependency API Compression**: `server.ts` natively compresses JSON responses ≥ 1 KB using `node:zlib` Brotli (`br`) or `gzip`, minimizing egress bandwidth even without proxy-level compression.
- **Immutable Hashed Assets**: Compiled Vite assets under `/assets` are served with `Cache-Control: public, max-age=31536000, immutable`, while `index.html` is served with `no-cache` for safe instant rollouts.
- **Background TTL Auto-Sync**: A lightweight `unref()`'d 60-second scheduler refreshes verified fixtures automatically whenever the configured cache TTL expires, avoiding cold-request latency spikes.

---

## 🔒 Security Best Practices

1. **Keep Secrets Server-Side**: The `GEMINI_API_KEY` is never sent to the client browser. All Gemini requests are executed through `/api/analyze/*` server proxy routes gated by verified fixture IDs.
2. **CORS & Rate Limiting**: Ensure your reverse proxy or Express middleware restricts unauthorized cross-origin calls and protects sync/AI endpoints from abuse.
3. **Container Non-Root User**: The production `Dockerfile` runs under `USER node` and disables `X-Powered-By` headers in Express.

> 📘 See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for full system and data-integrity flow diagrams.

