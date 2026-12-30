# 🏗️ FootyMetrics (v2.0.0) — End-to-End Rebuild Plan & Execution Blueprint

This document provides a step-by-step blueprint for rebuilding **FootyMetrics v2.0.0** from scratch. It outlines the project architecture, dual-host ESPN verified data pipeline & live DraftKings odds parser, time-weighted Dixon-Coles MLE engine (`dc-mle-v2`), zero-leakage walk-forward calibration & proper scoring rules, unlocked verified-gated Gemini Flash integration, `scrypt` Owner Admin auth, and code-split React 19 UI.

---

## 📋 Executive Summary & System Architecture

**FootyMetrics v2.0.0** is a high-performance football intelligence and quantitative modeling platform covering the **Top 7 European leagues** (Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Eredivisie, and Liga Portugal) under a **Strict Verified Fixtures Only** policy.

```mermaid
flowchart TB
    ESPN["Official ESPN Scoreboard API<br/>(Dual-Host Failover + DraftKings Odds)"] -->|"Active Week + 180d Store"| Sync["verifiedFixtureService.ts<br/>Strict Validation + Canonical espn:id + De-Vig"]
    Sync --> MLE["dixonColesMle.ts (dc-mle-v2)<br/>Time-Weighted MLE + Adaptive L2 + Temp T"]
    MLE --> Math["analyticsEngine.ts<br/>Calibrated Inference + +5% EV / 0.25× Kelly"]
    Math --> Server["server.ts (Express + zlib Brotli/Gzip)<br/>Walk-Forward Lab + Snapshot Ledger + scrypt Auth"]
    Server <-->|"Unlocked Verified IDs Only"| Gemini["Google Gemini Flash SDK"]
    Server -->|"SWR Cached JSON +<br/>Immutable Assets"| Client["React 19 + Vite Code-Split SPA<br/>Dashboard, 90d History, Footer Model Lab"]
```

### Core Stack
- **Frontend**: React 19, TypeScript, Vite 6 (`manualChunks` vendor splitting), Tailwind CSS v4, Lucide Icons, Recharts, Motion.
- **Backend**: Node.js 22 + Express, native `node:zlib` Brotli/Gzip middleware, `tsx` (dev), `esbuild` CommonJS bundle (`dist/server.cjs`) for production.
- **Data Integrity & Odds**: Official ESPN Scoreboard API via dual-host failover (`site.web.api.espn.com` → `site.api.espn.com`), live DraftKings odds extraction with zero fabricated fixtures or odds.
- **Quantitative Core**: Time-weighted Dixon-Coles MLE (`dixonColesMle.ts`), walk-forward temperature scaling, textbook proper scoring rules (`RPS`, `Log-Loss`, `Brier`, `ECE`), and `+5.0% EV` / Quarter-Kelly scanner.
- **AI & Security**: Unlocked `@google/genai` server-side proxy gated strictly on verified fixture IDs + `scrypt` & Bearer Owner Admin authentication (`OWNER_ADMIN_PASSWORD` or first-run custom password).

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
APP_URL=http://localhost:3000
OWNER_ADMIN_PASSWORD=
```

---

## 📐 Phase 2: Data Schemas, Verified Ingestion & Adaptive MLE Engine

### Step 2.1: Client-Safe League Config (`src/data/leaguesConfig.ts`)
Separate the lightweight 7-league definitions (`LEAGUES`, `LEAGUE_MAP`) from server-side team rating baselines (`src/data/mockDatabase.ts`) so frontend bundles never pull ~185 KB of static team/H2H datasets.

### Step 2.2: Dual-Host Verified Fixture & Odds Service (`src/services/verifiedFixtureService.ts`)
1. Pre-index team baselines into O(1) lookup maps and attach canonical numeric `espnTeamId` on every resolved club.
2. Fetch calendars and matchday scoreboards across all 7 leagues via dual-host failover (`site.web.api.espn.com` → `site.api.espn.com`) for both the active **Monday–Sunday** slate and the **180-day completed-match store** (10-worker pool + immutable past-day cache).
3. Parse embedded live **DraftKings** American odds (`1X2` moneyline and `Over/Under 2.5`) into decimal odds with multiplicative de-vigging and overround calculation (never fabricate odds when absent).
4. Never inject placeholder/mock fixtures on upstream errors—return an empty verified set and surface `isFixtureDataUnavailable = true`.

### Step 2.3: Time-Weighted Dixon-Coles MLE & Calibrated Inference (`src/services/dixonColesMle.ts`, `src/services/analyticsEngine.ts`)
1. Fit per-league attack ($\alpha_i$), defense ($\beta_i$), home advantage ($\gamma$), and low-score correlation ($\rho$) with warm-started weekly updates, sample-adaptive L2 ridge shrinkage (`[2.2, 3.4, 5.0]`), and expanded half-life grid search (`[90, 150, 210, 300, 450]` days).
2. Apply strict zero-leakage walk-forward post-hoc **Temperature Scaling ($T$)** fitted strictly on prior out-of-sample weeks.
3. Evaluate textbook proper scoring rules (`RPS`, `Log-Loss`, `3-Way Brier`, `ECE`, `Goal MAE`) against `static-v1` and `naive-v0`, and flag live **`+5.0% EV`** opportunities with **Quarter-Kelly (`0.25×`, capped at `3.0%`)** stake sizing.

---

## ⚡ Phase 3: High-Performance Express Server (`server.ts`)

1. **Native `zlib` Compression Middleware**: Compress `/api/*` JSON responses ≥ 1 KB with Brotli (`br`) or `gzip` and set `Vary: Accept-Encoding`.
2. **In-Flight Deduplication & Background Sync**: Deduplicate concurrent sync calls (`activeSyncPromise`, `activeHistorySyncPromise`) and run 60-second active-week TTL and 5-minute completed-match incremental loops.
3. **Model Lab & Snapshot Endpoints**: Expose `GET /api/model/lab`, `POST /api/model/retrain` (`"auto"` or `21–540` days), immutable Pre-Match Snapshot locking, and live Market Value Board aggregation.
4. **Hardened Owner Admin Auth**: Implement `/api/admin/auth/{status,setup,login,change-password,logout}` using `crypto.scryptSync` + 8-hour Bearer sessions + `OWNER_ADMIN_PASSWORD` env override (no hardcoded passwords).
5. **Unlocked Verified-ID Gated Gemini Endpoint**: `POST /api/analyze/:id` checks `allFixturesCache` first and returns `404 FIXTURE_NOT_VERIFIED` if absent; otherwise serves cached or freshly generated Gemini Flash tactical reports.

---

## 🎨 Phase 4: Code-Split React 19 UI

1. **Eager Core Shell (`App.tsx`, `Header.tsx`, `Footer.tsx`, `MatchPredictionsSummary.tsx`)**:
   - Loads immediately for fast First Contentful Paint, with **Model Lab** accessible from the Footer and AI Match Intel unlocked for all users.
   - Uses `useDeferredValue` on search input, single-pass `useMemo` aggregations, `React.memo` on `FixtureCard` & `TeamLogo`, and `AbortController` on filter requests.
2. **Lazy-Loaded Workspaces & On-Demand Modals (`React.lazy` + `Suspense`)**:
   - Secondary views (`PredictionHistoryView`, `LeagueStandingsTable`, `TeamComparisonView`, `AIReportsDigest`, `MLModelLab` with 5 tabs including `Market Edge (EV)`) and modals (`MatchAnalysisModal` with live sportsbook odds comparison, `DocsModal`, `AdminPanelModal`) are split into separate chunks and mounted only when opened.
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
