# 🏛️ FootyMetrics (v2.0.0) — System Architecture & Flow Diagrams

This document details the full-stack architectural design, data integrity safeguards, adaptive MLE & walk-forward evaluation flows, live sportsbook odds ingestion, hardened authentication, and performance engineering behind **FootyMetrics v2.0.0**.

---

## 1. High-Level System Architecture

FootyMetrics uses a unified full-stack Node.js + Express + Vite architecture designed for low-latency delivery, strict fixture verification, adaptive probabilistic modeling (`dc-mle-v2`), and zero fabricated data.

```mermaid
flowchart TB
    subgraph External["External Verified Data & AI Providers"]
        ESPN["Official ESPN Scoreboard API<br/>Dual-Host Failover (site.web.api -> site.api)<br/>Top 7 Leagues + Live DraftKings Odds"]
        Gemini["Google Gemini Flash API<br/>(@google/genai Server SDK)"]
    end

    subgraph Backend["Express.js Server (Node.js 22 / server.ts -> dist/server.cjs)"]
        Sync["Active Mon–Sun Verified Sync<br/>Promise.allSettled + DraftKings Odds Parser<br/>+ In-Flight Deduplication"]
        HistSync["180-Day Completed Match Store<br/>10-Worker Pool + Immutable Past-Day Cache"]
        Validate["Strict Integrity Validator<br/>(Event ID, Canonical espn:id, UTC Bounds, Status)"]
        MLE["dixonColesMle.ts (dc-mle-v2)<br/>Warm-Started Weekly MLE + Adaptive L2 λ<br/>+ Walk-Forward Temp Scaling (T) + Scoring Rules"]
        Math["analyticsEngine.ts<br/>Calibrated Multi-Market Inference +<br/>+5.0% EV / Quarter-Kelly Scanner"]
        Cache["In-Memory Verified Caches +<br/>Immutable Pre-Match Snapshot Registry"]
        AdminAuth["Owner Admin Auth (scrypt + Bearer)<br/>First-Run Setup / Env Override / Rate Limit"]
        Gate["Unlocked Verified-ID AI Firewall<br/>(Rejects Unknown IDs with 404)"]
        ReportCache["AI Tactical Report Cache<br/>(Zero-Token Repeat Reads)"]
        API["REST API Layer (/api/*)<br/>Native zlib Brotli/Gzip + SWR Headers"]
        Static["Static Asset Server<br/>(1-Year Immutable /assets)"]
    end

    subgraph Client["Code-Split React 19 SPA (Browser)"]
        Shell["Core Dashboard Shell<br/>Header + MatchPredictionsSummary + CSV Export"]
        Deferred["Deferred Search & Single-Pass<br/>useMemo Filtering/Sorting"]
        LazyTabs["React.lazy Workspaces<br/>90-Day History | Standings | Compare<br/>AI Digest | Footer Model Lab (5 Tabs)"]
        LazyModals["On-Demand React.lazy Modals<br/>Match Analysis (Live Odds) | Admin | Docs"]
    end

    ESPN -->|"Concurrent HTTPS + Failover"| Sync
    ESPN -->|"Calendar Discovery + 10-Worker Pool"| HistSync
    Sync --> Validate
    HistSync --> Validate
    Validate -->|"1,043+ Completed Matches"| MLE
    Validate -->|"Active Fixtures + DraftKings Odds"| Math
    MLE -->|"Fitted α, β, γ, ρ, λ, T"| Math
    Math --> Cache
    Cache --> API
    AdminAuth --> API
    API -->|"Brotli/Gzip JSON"| Shell
    API -->|"Lazy /api/teams & /api/model/lab"| LazyTabs
    Static -->|"Split Vendor + Route Chunks"| Shell

    LazyModals -->|"POST /api/analyze/:id"| Gate
    Gate -->|"Verified ID Check"| Cache
    Gate --> ReportCache
    ReportCache -->|"Cache Miss"| Gemini
    Gemini -->|"Structured Tactical JSON"| ReportCache
    ReportCache --> LazyModals

    Shell --> Deferred
    Shell --> LazyTabs
    Shell --> LazyModals
```

---

## 2. Verified Data Ingestion, Dual-Host Failover & 180-Day MLE Pipeline

Every active fixture and historical result is fetched from official ESPN league endpoints via `fetchEspnScoreboardJson`, which prioritizes `https://site.web.api.espn.com` and automatically fails over to `https://site.api.espn.com` if Akamai returns a non-200 response. Concurrent sync calls share a single in-flight promise (`activeSyncPromise` / `activeHistorySyncPromise`) to prevent duplicate upstream bursts.

```mermaid
sequenceDiagram
    autonumber
    participant Timer as Background Loops (60s / 5m)
    participant Server as Express Server (server.ts)
    participant Fetcher as verifiedFixtureService.ts
    participant ESPN as ESPN Dual-Host API (7 Leagues)
    participant MLE as dixonColesMle.ts
    participant Engine as analyticsEngine.ts

    Timer->>Server: Trigger active-week & 180-day completed sync
    par Active Mon–Sun Slate
        Server->>Fetcher: fetchAllVerifiedTop7Fixtures()
        Fetcher->>ESPN: GET /scoreboard + active Mon–Sun dates (7 leagues)
        ESPN-->>Fetcher: Verified events + embedded DraftKings odds
        Fetcher->>Fetcher: Validate event, resolve canonical espn:id, de-vig odds
    and 180-Day Completed Match Store
        Server->>Fetcher: fetchVerifiedCompletedHistory90Days(180)
        Fetcher->>ESPN: Calendar discovery + 10-worker pool (immutable past-day cache)
        ESPN-->>Fetcher: 1,043+ completed Top 7 league results
    end

    Server->>MLE: runWalkForwardEvaluation(180d samples)
    MLE->>MLE: Warm-started weekly fits (adaptive L2 λ, half-life grid, OOS Temp T)
    MLE-->>Server: WalkForwardEvaluationReport + liveLeagueModels (dc-mle-v2)
    Server->>Engine: applyAdaptiveModelToFixtures(fixtures, liveLeagueModels)
    Engine-->>Server: Calibrated 1X2/xG/Totals + +5% EV & Quarter-Kelly opportunities
    Server->>Server: Lock immutable pre-match snapshots + build Market Value Board
```

---

## 3. Unlocked Verified-ID AI Firewall

Match probabilities and AI narratives are strictly decoupled from fixture creation. AI Match Intel is unlocked for all users (no VIP gate), while the server-side firewall guarantees the LLM can **never** invent or analyze an unverified fixture.

```mermaid
flowchart LR
    Req["Client Requests Analysis<br/>POST /api/analyze/:fixtureId"] --> Lookup{"Exists in Verified<br/>allFixturesCache?"}
    Lookup -->|"No"| Reject["HTTP 404<br/>FIXTURE_NOT_VERIFIED<br/>(AI Fabrication Blocked)"]
    Lookup -->|"Yes"| CacheHit{"Cached in<br/>aiReportsCache?"}
    CacheHit -->|"Yes"| ReturnCached["Return Cached Report<br/>(0 ms / 0 AI Tokens)"]
    CacheHit -->|"No"| KeyCheck{"GEMINI_API_KEY<br/>Configured?"}
    KeyCheck -->|"Yes"| CallGemini["Call Gemini Flash API<br/>with Verified Fixture &<br/>Calibrated dc-mle-v2 Context"]
    CallGemini -->|"Success"| StoreCache["Cache & Return<br/>AI Tactical Report"]
    CallGemini -->|"Quota / Network Error"| Fallback["Deterministic Statistical<br/>Report from Dixon-Coles"]
    KeyCheck -->|"No"| Fallback
    Fallback --> ReturnDet["Return Deterministic<br/>Tactical Breakdown"]
```

---

## 4. Owner Admin Security Architecture (`scrypt` + Bearer Auth)

To eliminate hardcoded credentials while keeping self-hosting effortless, Owner Admin authentication (`server.ts`) supports two secure modes:

1. **Environment Override (`OWNER_ADMIN_PASSWORD`)**: When set in deployment secrets or `.env`, timing-safe SHA-256 comparison validates logins against the secret immediately.
2. **First-Run Custom Setup**: When `OWNER_ADMIN_PASSWORD` is unset, the first owner visit to `/admin_setup` creates a custom password hashed with `crypto.scryptSync` + 16-byte random salt.
3. **Protected Admin Routes**: Successful setup or login issues an 8-hour random 256-bit Bearer token validated by `requireAdminAuth`, with 15-minute sliding rate-limiting on failed attempts and zero default passwords anywhere in source or UI.

---

## 5. Key Performance Optimizations

| Layer | Optimization | Architectural Impact |
|---|---|---|
| **Ingestion** | Parallel `Promise.allSettled` + dual-host ESPN failover (`site.web.api` → `site.api`) | Eliminates Akamai `403` bursts and loads active week in ~400ms |
| **Historical Store** | Calendar discovery + 10-worker pool + immutable finalized-day cache | 180-day store warms cleanly; 5-minute incremental refreshes query only last 2 UTC days |
| **MLE Solver** | Warm-started weekly optimizer + pre-bucketed evaluation weeks + `FACTORIAL_LUT` | Runs full multi-ridge & multi-half-life walk-forward grid across 1,043 matches in `~1.2s` |
| **Odds Pipeline** | Zero-extra-request DraftKings odds extraction from ESPN scoreboard JSON | Live 1X2 & O/U 2.5 odds + de-vigging + EV/Kelly with zero additional network latency |
| **Network** | Native Node `zlib` Brotli (`br`) & Gzip compression middleware on `/api/*` | Compresses JSON API payloads by ~70–85% with zero extra npm dependencies |
| **HTTP Caching** | `Cache-Control` with `stale-while-revalidate` + 1-year `immutable` `/assets` | Enables instant repeat navigation and CDN/browser edge caching |
| **Client Bundle** | Decoupled `leaguesConfig.ts` + lazy `/api/teams` + `React.lazy` tabs/modals + Vite `manualChunks` | Strips ~185 KB of static team/H2H data and Recharts from initial dashboard paint |

---

## 6. Core REST API Surface (v2.0.0)

| Method | Endpoint | Auth / Caching | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | `no-cache` | Server status, cached fixture/history counts, sync timings, Gemini readiness |
| `GET` | `/api/fixtures/verification-status` | Live audit | `STRICT_OFFICIAL_ONLY` policy proof and per-league verified counts |
| `GET` | `/api/fixtures` | `max-age=60, swr=120` + `br/gzip` | Active Mon–Sun verified fixtures with calibrated `dc-mle-v2` metrics & live DraftKings odds |
| `GET` | `/api/leagues` / `/api/teams` | `max-age=300, swr=600` + `br/gzip` | Top 7 leagues metadata & lazy-loaded team directory |
| `GET` | `/api/standings/:leagueId` | `max-age=300, swr=600` + `br/gzip` | League table and standings ratings |
| `GET` | `/api/compare` | Live compute | Cross-league Dixon-Coles simulation (`?team1=ars&team2=rma`) |
| `POST` | `/api/analyze/:fixtureId` | Verified-ID gated + cached | Unlocked Gemini / deterministic tactical breakdown |
| `GET` | `/api/model/lab` | `no-cache` | Full walk-forward evaluation (RPS, Log-Loss, Brier, ECE, Temperature $T$, team ratings, snapshots, Market Edge EV board) |
| `POST` | `/api/model/retrain` | Live compute | Refit `dc-mle-v2` with `"auto"` or manual `halfLifeDays` (`21–540`) |
| `GET` | `/api/model/metrics` | `no-cache` | Live out-of-sample summary metrics (backwards-compatible shape) |
| `GET` | `/api/predictions/history` | `max-age=120, swr=300` + `br/gzip` | Rolling 90-day live ESPN graded ledger + summary analytics |
| `POST` | `/api/predictions/history/sync` | `no-store` | Trigger incremental ESPN completed-match sync |
| `GET/POST` | `/api/admin/auth/*` | Public / `Bearer` | Owner Admin `status`, first-run `setup`, `login`, `change-password`, `logout` |
| `GET/POST` | `/api/admin/settings` & `/stats` | `GET` public / `POST` `Bearer` | Admin configuration, cache telemetry & verified resync triggers |
