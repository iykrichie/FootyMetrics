# ⚽ FootyMetrics: Probabilistic Football Match Modelling

FootyMetrics is a high-performance, full-stack probabilistic football (soccer) match prediction and tactical intelligence platform covering the **Top 7 European leagues**. Powered by a **Dixon-Coles bivariate Poisson model**, **Monte Carlo simulations**, **strict ESPN-verified fixtures**, and **Google Gemini Flash AI**, FootyMetrics delivers fast, verifiable match analysis with zero fabricated fixtures.

---

## 🚀 Key Features

- **🛡️ Strict Verified Fixtures Only**: Every match displayed is independently fetched and verified from the official **ESPN Scoreboard API** across the **Top 7 European Leagues** — English Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Eredivisie, and Liga Portugal. Unverified or fabricated matches are strictly blocked.
- **⭐ Weekly Match Outlook (Monday–Sunday)**: Highlights the matches with the clearest outcome probabilities, expected goals (xG), and most likely Dixon-Coles scorelines strictly scoped to the active 7-day Monday–Sunday matchweek.
- **🧮 Dixon-Coles & Monte Carlo Engine**: Computes exact score probability matrices ($P(X=x, Y=y)$) using an O(1) factorial lookup table, 1X2 probabilities, Over/Under 2.5, Both Teams To Score (BTTS), and Double Chance markets.
- **🤖 Verified-Gated Gemini AI Breakdown**: Server-side proxy using `@google/genai` generates deep tactical match reports strictly for verified fixture IDs (returning `404 FIXTURE_NOT_VERIFIED` for unknown IDs) with response caching to minimize token costs.
- **⚡ High-Performance Architecture**: Parallel `Promise.allSettled` league ingestion, in-flight sync deduplication, native Node `zlib` Brotli/Gzip API compression, `stale-while-revalidate` HTTP caching, and code-split React 19 lazy routes/modals.
- **📊 Interactive Analytics Suite**: League Standings, Cross-League Team Comparison, Win/Loss Prediction History Ledger, ML Model Diagnostics Lab, and In-App API Explorer.
- **🎨 Responsive Fluid UI**: Desktop, tablet, and mobile-ready layout with dark/light mode support and deferred instant search.

---

## 🗺️ System Architecture & Data Flow

```mermaid
flowchart LR
    ESPN["Official ESPN API<br/>(Top 7 Leagues)"] -->|"Parallel Promise.allSettled"| Validator["Strict Fixture Validator<br/>& O(1) Team Resolver"]
    Validator -->|"Verified Fixtures Only"| Engine["Dixon-Coles &<br/>Monte Carlo Engine"]
    Engine --> Cache["In-Memory TTL Cache<br/>(Auto-Refresh + Dedupe)"]
    Cache --> Express["Express API<br/>(Brotli/Gzip + SWR Headers)"]
    Express -->|"Code-Split Chunks +<br/>Compressed JSON"| SPA["React 19 + Tailwind v4 SPA<br/>(Lazy Tabs & Modals)"]
    SPA -->|"POST /api/analyze/:id"| Gate{"Verified ID<br/>Gate"}
    Gate -->|"Not Found"| Reject["404 FIXTURE_NOT_VERIFIED"]
    Gate -->|"Verified"| Gemini["Gemini Flash Proxy<br/>+ Report Cache"]
    Gemini --> SPA
```

> 📘 For complete sequence diagrams, AI gating flowcharts, and bundle/caching engineering details, see **[ARCHITECTURE.md](./ARCHITECTURE.md)**.

---

## ⚡ Performance Optimizations

- **Parallel Verified Sync (Monday–Sunday Only)**: Fetches all 7 leagues concurrently via `Promise.allSettled`, resolving only active matchdays within the current 7-day Monday–Sunday window, with in-flight promise deduplication and a 60-second background TTL refresh loop.
- **Native Brotli & Gzip Compression**: Built-in `node:zlib` compression middleware automatically compresses `/api/*` JSON responses (≥ 1 KB), cutting payload sizes by ~70–85%.
- **Code Splitting & Lazy Loading**: Vite vendor chunk splitting (`vendor-react`, `vendor-icons`, `vendor-charts`, `vendor-motion`), `React.lazy` tab/modal loading, and on-demand `/api/teams` fetching keep the initial client bundle lean and First Contentful Paint fast.
- **Optimized Rendering**: `React.memo` on fixture rows/logos, `useDeferredValue` on search input, single-pass `useMemo` aggregations, and `AbortController` cancellation for filter changes.

---

## 🛠 Tech Stack

- **Frontend**: React 19, Vite 6, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Motion.
- **Backend / API**: Express.js on Node.js 20 (`tsx` in dev, `esbuild` single-file `dist/server.cjs` in production), native `node:zlib` compression.
- **AI Integration**: `@google/genai` SDK (server-side proxy only; API key never exposed to client).
- **Analytics Engine**: Dixon-Coles bivariate Poisson model + Monte Carlo simulation with O(1) factorial LUT.

---

## 📁 Repository Structure

```text
├── src/
│   ├── components/            # Eager dashboard + React.lazy tabs & modals
│   ├── data/
│   │   ├── leaguesConfig.ts   # Lightweight Top 7 leagues config & O(1) map (client-safe)
│   │   ├── mockDatabase.ts    # Server-side team rating baselines & H2H lookups
│   │   └── predictionHistoryData.ts
│   ├── services/
│   │   ├── analyticsEngine.ts        # Dixon-Coles & Monte Carlo math engine
│   │   └── verifiedFixtureService.ts # Parallel ESPN fetcher & strict validator
│   ├── utils/dateUtils.ts     # Strict 7-day Monday–Sunday active matchweek calendar math
│   ├── types.ts               # Shared TypeScript interfaces
│   ├── App.tsx                # Code-split SPA shell
│   └── main.tsx               # Client entrypoint
├── server.ts                  # Express API, zlib compression, TTL sync, Vite middleware
├── ARCHITECTURE.md            # System architecture, Mermaid flow diagrams & perf matrix
├── LOCAL_SETUP.md             # Docker Desktop & native Node.js local run/test guide
├── DEPLOYMENT.md              # Docker, Nginx, PM2, and Cloud Run production guide
├── MODEL_SPECIFICATION.md     # Dixon-Coles math model & Monte Carlo specification
├── BUILD_PLAN.md              # Full end-to-end rebuild blueprint
└── BUILD_PLAN_LIGHT.md        # Minimalist FootyMetrics Lite rebuild blueprint
```

---

## ⚡ Quick Start: Running Locally with Docker

The fastest way to test and run FootyMetrics on your laptop without managing local Node.js environments is with **Docker Desktop**:

### 1. Launch with Docker Compose (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/iykrichie/FootyMetrics.git
cd FootyMetrics

# 2. Configure environment (optional, for Gemini AI match reports)
cp .env.example .env
# Edit .env and set GEMINI_API_KEY if desired

# 3. Build & start the container
docker compose up --build -d

# 4. Follow live server logs
docker compose logs -f
```

Open **`http://localhost:3000`** in your browser.

### 2. Standalone Docker CLI (Alternative)

```bash
# Build the Docker image
docker build -t footymetrics:latest .

# Run container on port 3000
docker run -d --name footymetrics_app -p 3000:3000 --env-file .env footymetrics:latest

# Check container logs
docker logs -f footymetrics_app
```

### 3. Verify & Test Your Local Docker Instance

```bash
# 1. Test server health, cache count & parallel sync duration
curl -s http://localhost:3000/api/health

# 2. Verify strict zero-fabrication data integrity across Top 7 leagues
curl -s http://localhost:3000/api/fixtures/verification-status

# 3. Confirm native Gzip/Brotli compression & SWR cache headers
curl -sI -H "Accept-Encoding: br, gzip" "http://localhost:3000/api/fixtures"

# 4. Confirm AI fabrication gate rejects unverified fixture IDs (HTTP 404)
curl -s -X POST http://localhost:3000/api/analyze/fake-fixture-id
```

To stop the container:
```bash
docker compose down
# Or if using standalone container:
docker stop footymetrics_app && docker rm footymetrics_app
```

---

## 💻 Alternative: Running with Local Node.js

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional)
cp .env.example .env

# 3. Start development server
npm run dev
```

Navigate to `http://localhost:3000`.

---

## 📖 Further Documentation

- 🏛️ **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Complete system architecture, Mermaid flow diagrams, caching architecture, and performance engineering details.
- 💻 **[LOCAL_SETUP.md](./LOCAL_SETUP.md)** - Step-by-step guide for local laptop execution via **Docker Desktop** (Windows WSL2, macOS Intel/Apple Silicon, Linux) and native Node.js, including verification tests.
- 🐳 **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production hosting with **Docker**, **Nginx**, **Cloud Run**, and **PM2**.
- 📊 **[MODEL_SPECIFICATION.md](./MODEL_SPECIFICATION.md)** - Mathematical documentation of the Dixon-Coles bivariate Poisson model & Monte Carlo engine.
- 🏗️ **[BUILD_PLAN.md](./BUILD_PLAN.md)** & ⚡ **[BUILD_PLAN_LIGHT.md](./BUILD_PLAN_LIGHT.md)** - Full and minimalist rebuild blueprints.
