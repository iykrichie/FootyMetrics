# ⚽ FootyMetrics: Probabilistic Football Match Modelling

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-059669.svg)](./LICENSE)
[![Copyright](https://img.shields.io/badge/Copyright-2026_Ikechukwu_Mbaliri_(@iykrichie)-0f172a.svg)](./COPYRIGHT.md)
[![Attribution Required](https://img.shields.io/badge/Forks_&_Reuse-Attribution_Required-d97706.svg)](./NOTICE)

FootyMetrics is a high-performance, full-stack probabilistic football (soccer) match prediction and tactical intelligence platform covering the **Top 7 European leagues**. Originally conceived, designed, and engineered by **Ikechukwu Mbaliri ([@iykrichie](https://github.com/iykrichie))**, FootyMetrics combines a **Dixon-Coles bivariate Poisson model**, **Monte Carlo simulations**, **strict ESPN-verified Monday–Sunday fixtures**, and **Google Gemini Flash AI** with zero fabricated fixtures.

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

> 📘 For complete sequence diagrams, AI gating flowcharts, and bundle/caching engineering details, see **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)**.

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
├── docs/                              # Technical, architecture, setup & portfolio docs
│   ├── ARCHITECTURE.md                # System architecture, Mermaid flow diagrams & perf matrix
│   ├── MODEL_SPECIFICATION.md         # Dixon-Coles math model & Monte Carlo specification
│   ├── PORTFOLIO_SLIDE_DECK.md        # Executive case study, 14-slide deck & AI engineering showcase
│   ├── LOCAL_SETUP.md                 # Docker Desktop & native Node.js local run/test guide
│   ├── DEPLOYMENT.md                  # Docker, Nginx, PM2, and Cloud Run production guide
│   ├── BUILD_PLAN.md                  # Full end-to-end rebuild blueprint
│   └── BUILD_PLAN_LIGHT.md            # Minimalist FootyMetrics Lite rebuild blueprint
├── public/
│   └── favicon.ico                    # Static browser icon served by Vite & Express
├── src/
│   ├── components/
│   │   ├── layout/                    # Header, Footer, WorkspaceToolbar, VerticalAdBanner
│   │   ├── common/                    # Shared UI primitives (TeamLogo)
│   │   ├── fixtures/                  # Weekly Mon–Sun slate (MatchPredictionsSummary, FixtureCard)
│   │   ├── analytics/                 # React.lazy workspaces (PredictionHistoryView, Standings, Compare, AI Digest, ML Lab, Arch Docs)
│   │   └── modals/                    # React.lazy modals (MatchAnalysisModal, DocsModal, AdminPanelModal, UserAuthModal)
│   ├── data/
│   │   ├── leaguesConfig.ts           # Lightweight Top 7 leagues config & O(1) map (client-safe)
│   │   ├── teamsData.ts               # Core league club ratings & metadata
│   │   ├── extraLeaguesTeams.ts       # Eredivisie & Liga Portugal club ratings
│   │   ├── realH2HData.ts             # Historical head-to-head lookup records
│   │   ├── fixturesSchedule.ts        # Reference schedule helpers
│   │   ├── mockDatabase.ts            # Server-side team rating baselines & H2H lookups
│   │   └── predictionHistoryData.ts   # Deterministic market grading, 90-day analytics & v2 cache
│   ├── services/
│   │   ├── analyticsEngine.ts         # Dixon-Coles bivariate Poisson & Monte Carlo engine
│   │   └── verifiedFixtureService.ts  # Parallel ESPN fetcher, strict validator & 90-day history sync
│   ├── styles/
│   │   └── index.css                  # Global Tailwind CSS v4 & typography tokens
│   ├── types/
│   │   └── index.ts                   # Shared TypeScript domain interfaces
│   ├── utils/
│   │   └── dateUtils.ts               # Strict 7-day Monday–Sunday UTC matchweek calendar math
│   ├── App.tsx                        # Code-split React 19 SPA shell
│   └── main.tsx                       # Client entrypoint
├── server.ts                          # Express API, zlib compression, TTL sync & lazy Vite dev middleware
├── index.html                         # Vite HTML entry point
├── Dockerfile                         # Multi-stage Node 22 Alpine production container
├── docker-compose.yml                 # Local Docker Compose orchestration
├── LICENSE                            # Official Apache License 2.0
├── NOTICE                             # Legally binding Apache 2.0 attribution notice (§4(d))
├── COPYRIGHT.md                       # Design concept protection, brand rights & fork credit rules
├── CONTRIBUTING.md                    # Forking, attribution & pull request guidelines
└── CITATION.cff                       # GitHub-native repository citation metadata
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

- 🏛️ **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Complete system architecture, Mermaid flow diagrams, caching architecture, and performance engineering details.
- 🎯 **[docs/PORTFOLIO_SLIDE_DECK.md](./docs/PORTFOLIO_SLIDE_DECK.md)** - Executive 14-slide portfolio case study & AI-augmented engineering showcase for hiring managers and researchers.
- 📊 **[docs/MODEL_SPECIFICATION.md](./docs/MODEL_SPECIFICATION.md)** - Mathematical documentation of the Dixon-Coles bivariate Poisson model & Monte Carlo engine.
- 💻 **[docs/LOCAL_SETUP.md](./docs/LOCAL_SETUP.md)** - Step-by-step guide for local laptop execution via **Docker Desktop** (Windows WSL2, macOS Intel/Apple Silicon, Linux) and native Node.js, including verification tests.
- 🐳 **[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)** - Production hosting with **Docker**, **Nginx**, **Cloud Run**, and **PM2**.
- 🏗️ **[docs/BUILD_PLAN.md](./docs/BUILD_PLAN.md)** & ⚡ **[docs/BUILD_PLAN_LIGHT.md](./docs/BUILD_PLAN_LIGHT.md)** - Full and minimalist rebuild blueprints.
- ⚖️ **[COPYRIGHT.md](./COPYRIGHT.md)**, **[LICENSE](./LICENSE)**, **[NOTICE](./NOTICE)** & **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Legal copyright protection, design concept rights, and fork attribution policy.

---

## ©️ Copyright, Design Concept & Mandatory Attribution

**Copyright © 2026 Ikechukwu Mbaliri ([@iykrichie](https://github.com/iykrichie)). All rights reserved.**

FootyMetrics — including its source code, original product concept, UI/UX design system, strict verified-fixture architecture, and technical documentation — is licensed under the **[Apache License 2.0](./LICENSE)** together with a legally binding **[NOTICE](./NOTICE)** file (Section 4(d)) and **[COPYRIGHT.md](./COPYRIGHT.md)** policy.

### If You Fork, Reuse, or Deploy This Project, You MUST Give Credit

Anyone forking, cloning, modifying, deploying, or building derivative works from this repository must:

1. **Keep Legal Files Intact**: Preserve [`LICENSE`](./LICENSE), [`NOTICE`](./NOTICE), [`COPYRIGHT.md`](./COPYRIGHT.md), and all SPDX copyright headers in source files.
2. **Credit the Original Author**: Clearly attribute **Ikechukwu Mbaliri (`@iykrichie`)** with a link to `https://github.com/iykrichie/FootyMetrics` in your repository's `README.md` **and** in the footer or About section of any deployed web app.
3. **State Your Changes**: Prominently mark any modifications made to original files (Apache 2.0, §4(b)).
4. **Respect Brand Rights**: Do not reuse the **FootyMetrics** or **VantageArk** brand names to imply official endorsement (Apache 2.0, §6).

**Copy-paste attribution for your `README.md`:**
```markdown
Built upon [FootyMetrics](https://github.com/iykrichie/FootyMetrics), originally designed and engineered by **Ikechukwu Mbaliri ([@iykrichie](https://github.com/iykrichie))**, licensed under the Apache License 2.0.
```

For commercial white-label licensing or inquiries without attribution requirements, contact **Ikechukwu Mbaliri** via [vantageark.com.ng/#contact](https://vantageark.com.ng/#contact) or `mbaliri.ikechukwu@gmail.com`.
