# 🏗️ FootyMetrics — End-to-End Rebuild Plan & Execution Blueprint

This document provides a step-by-step blueprint for rebuilding **FootyMetrics** from scratch. It outlines the project architecture, Top 7 European leagues verified data pipeline, Dixon-Coles math engine, verified-gated Gemini Flash integration, performance optimizations, and code-split React 19 UI.

---

## 📋 Executive Summary & System Architecture

**FootyMetrics** is a high-performance football intelligence platform covering the **Top 7 European leagues** (Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Eredivisie, and Liga Portugal) under a **Strict Verified Fixtures Only** policy.

```mermaid
flowchart TB
    ESPN["Official ESPN Scoreboard API<br/>(7 Leagues)"] -->|"Parallel Promise.allSettled"| Sync["verifiedFixtureService.ts<br/>Strict Validation + O(1) Team Map"]
    Sync --> Math["analyticsEngine.ts<br/>Dixon-Coles (O(1) LUT) + Monte Carlo"]
    Math --> Server["server.ts (Express + zlib Brotli/Gzip)<br/>TTL Cache + Dedupe + Verified-ID AI Gate"]
    Server <-->|"Verified IDs Only"| Gemini["Google Gemini Flash SDK"]
    Server -->|"SWR Cached JSON +<br/>Immutable Assets"| Client["React 19 + Vite Code-Split SPA<br/>Lazy Tabs/Modals + Deferred Search"]
```

### Core Stack
- **Frontend**: React 19, TypeScript, Vite 6 (`manualChunks` vendor splitting), Tailwind CSS v4, Lucide Icons, Recharts, Motion.
- **Backend**: Node.js 20 + Express, native `node:zlib` Brotli/Gzip middleware, `tsx` (dev), `esbuild` CommonJS bundle (`dist/server.cjs`) for production.
- **Data Integrity**: Official ESPN Scoreboard API fetched concurrently across all 7 leagues; zero fabricated or fallback mock fixtures.
- **AI Intelligence**: `@google/genai` server-side proxy gated strictly on verified fixture IDs with response caching.

---

## 💻 System Requirements & Prerequisites

- **Node.js**: `v20.x` or higher (or Docker Desktop)
- **Package Manager**: `npm` v10+
- **Port**: `http://0.0.0.0:3000`
- **Environment Key**: Optional `GEMINI_API_KEY` (kept strictly server-side).

---

## 🛠️ Phase 1: Environment, Bundling & Configuration

### Step 1.1: Vite Performance Configuration (`vite.config.ts`)
Configure React, Tailwind v4, and `manualChunks` to isolate heavy libraries so the initial dashboard bundle stays compact:
- `vendor-react`: `react`, `react-dom`
- `vendor-icons`: `lucide-react`
- `vendor-charts`: `recharts` (downloaded only when opening ML Lab, History, or Team Comparison)
- `vendor-motion`: `motion`
- Set `target: 'es2022'`, `cssCodeSplit: true`, `sourcemap: false`.

### Step 1.2: Environment Variable Template (`.env.example`)
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
NODE_ENV=development
```

---

## 📐 Phase 2: Data Schemas, Verified Ingestion & Math Engine

### Step 2.1: Client-Safe League Config (`src/data/leaguesConfig.ts`)
Separate the lightweight 7-league definitions (`LEAGUES`, `LEAGUE_MAP`) from server-side team rating baselines (`src/data/mockDatabase.ts`) so frontend bundles never pull ~185 KB of static team/H2H datasets.

### Step 2.2: Parallel Verified Fixture Service (`src/services/verifiedFixtureService.ts`)
1. Pre-index team baselines into O(1) lookup maps (`TEAM_BY_EXACT_NAME`, `TEAM_BY_LEAGUE_AND_SHORT`, `TEAM_BY_SHORT`) + resolution cache.
2. Fetch calendars for all 7 leagues concurrently via `Promise.allSettled` using a dynamic rolling 3-week horizon (`getWeeklyForecastRanges()`).
3. Fetch active matchday scoreboards concurrently per league and strictly validate every event (`id`, `home`, `away`, `kickoffDate`, `kickoffTime`, `status`).
4. Never inject placeholder/mock fixtures on upstream errors—return an empty verified set and surface `isFixtureDataUnavailable = true`.

### Step 2.3: O(1) Dixon-Coles & Monte Carlo Engine (`src/services/analyticsEngine.ts`)
1. Precompute factorials $0!\dots12!$ in `FACTORIAL_LUT`.
2. Compute expected goals $(\lambda, \mu)$, apply Dixon-Coles low-score correction $\tau(x, y, \lambda, \mu, \rho)$, and derive 1X2, Over/Under 2.5, BTTS, Double Chance, and exact scoreline probabilities.

---

## ⚡ Phase 3: High-Performance Express Server (`server.ts`)

1. **Native `zlib` Compression Middleware**: Compress `/api/*` JSON responses ≥ 1 KB with Brotli (`br`) or `gzip` and set `Vary: Accept-Encoding`.
2. **In-Flight Deduplication & Auto-Refresh**: Deduplicate concurrent sync calls via `activeSyncPromise` and run an `unref()`'d 60-second background TTL check.
3. **HTTP Caching Headers**:
   - `/api/fixtures`: `public, max-age=60, stale-while-revalidate=120`
   - `/api/leagues`, `/api/teams`, `/api/standings/:leagueId`: `public, max-age=300, stale-while-revalidate=600`
   - `/assets/*` (prod): `public, max-age=31536000, immutable`
4. **Verified-ID Gated Gemini Endpoint**: `POST /api/analyze/:id` checks `allFixturesCache` first and returns `404 FIXTURE_NOT_VERIFIED` if absent; otherwise serves cached or freshly generated Gemini Flash tactical reports.

---

## 🎨 Phase 4: Code-Split React 19 UI

1. **Eager Core Shell (`App.tsx`, `Header.tsx`, `MatchPredictionsSummary.tsx`)**:
   - Loads immediately for fast First Contentful Paint.
   - Uses `useDeferredValue` on search input, single-pass `useMemo` aggregations, `React.memo` on `FixtureCard` & `TeamLogo`, and `AbortController` on filter requests.
2. **Lazy-Loaded Tabs & On-Demand Modals (`React.lazy` + `Suspense`)**:
   - Secondary views (`PredictionHistoryView`, `LeagueStandingsTable`, `TeamComparisonView`, `AIReportsDigest`, `MLModelLab`, `ArchitectureDocs`) and modals (`MatchAnalysisModal`, `DocsModal`, `AdminPanelModal`, `UserAuthModal`) are split into separate chunks and mounted only when opened.
   - `teams` data is lazy-fetched from `GET /api/teams` only when the user opens Standings or Team Comparison.

---

## 🚀 Phase 5: Verification & Deployment

```bash
# 1. Type-check
npm run lint

# 2. Build Vite code-split assets + esbuild server bundle
npm run build

# 3. Run via Docker Compose
docker compose up --build -d
```

> 📘 See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for full Mermaid flow diagrams and **[BUILD_PLAN_LIGHT.md](./BUILD_PLAN_LIGHT.md)** for a minimalist 10-file variant.
