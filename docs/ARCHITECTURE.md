# 🏛️ FootyMetrics — System Architecture & Flow Diagrams

This document details the general architectural design, data integrity safeguards, execution flows, and performance engineering behind **FootyMetrics**.

---

## 1. High-Level System Architecture

FootyMetrics uses a unified full-stack Node.js + Express + Vite architecture designed for low-latency delivery, strict fixture verification, and zero fabricated data.

```mermaid
flowchart TB
    subgraph External["External Verified Data & AI Providers"]
        ESPN["Official ESPN Scoreboard API<br/>(Top 7 European Leagues)"]
        Gemini["Google Gemini Flash API<br/>(@google/genai Server SDK)"]
    end

    subgraph Backend["Express.js Server (Node.js 20 / server.ts)"]
        Sync["Parallel Verified Fixture Sync<br/>Promise.allSettled (7 Leagues × Dates)<br/>+ In-Flight Deduplication"]
        Validate["Strict Integrity Validator<br/>(Teams, Date, Kickoff, Status, Event ID)"]
        Cache["In-Memory Verified TTL Cache<br/>+ 60s Background Refresh Loop"]
        Math["O(1) Dixon-Coles & Monte Carlo Engine<br/>(Precomputed Factorial LUT + 7x7 Matrix)"]
        Gate["Verified-ID AI Gate<br/>(Rejects Unknown IDs with 404)"]
        ReportCache["AI Tactical Report Cache<br/>(Token Cost Deduplication)"]
        API["REST API Layer (/api/*)<br/>+ Native zlib Brotli/Gzip<br/>+ SWR Cache-Control Headers"]
        Static["Static Asset Server<br/>(1-Year Immutable /assets)"]
    end

    subgraph Client["Code-Split React 19 SPA (Browser)"]
        Shell["Core Dashboard Shell<br/>Header + MatchPredictionsSummary"]
        Deferred["Deferred Search & Single-Pass<br/>useMemo Filtering/Sorting"]
        LazyTabs["React.lazy Tabs<br/>Standings | Compare | History<br/>AI Digest | ML Lab | Arch Docs"]
        LazyModals["On-Demand React.lazy Modals<br/>Match Analysis | Auth | Admin | Docs"]
    end

    ESPN -->|"Concurrent HTTPS Fetches"| Sync
    Sync --> Validate
    Validate -->|"Verified Records Only"| Math
    Math --> Cache
    Cache --> API
    API -->|"Brotli/Gzip JSON"| Shell
    API -->|"Lazy /api/teams"| LazyTabs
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

## 2. Verified Data Ingestion & Parallel Sync Flow

Every fixture displayed in FootyMetrics is fetched concurrently from official ESPN league endpoints, independently validated, enriched with Dixon-Coles probabilities, and stored in the verified cache. Concurrent sync calls share a single in-flight promise (`activeSyncPromise`) to prevent duplicate upstream bursts.

```mermaid
sequenceDiagram
    autonumber
    participant Timer as 60s TTL Loop / User Sync
    participant Server as Express Server (server.ts)
    participant Fetcher as verifiedFixtureService.ts
    participant ESPN as Official ESPN API (7 Leagues)
    participant Engine as analyticsEngine.ts

    Timer->>Server: Trigger sync (startup / TTL / POST /api/jobs/trigger-refresh)
    alt Sync already in progress
        Server-->>Timer: Join activeSyncPromise (Deduplicated)
    else Start fresh sync
        Server->>Fetcher: fetchVerifiedTop7Fixtures()
        par Concurrent Single-Week League Fetching (Promise.allSettled)
            Fetcher->>ESPN: GET /scoreboard + active Mon–Sun /scoreboard?dates=YYYYMMDD (7 leagues)
            ESPN-->>Fetcher: Raw ESPN event payloads strictly within active Mon–Sun window
        end
        loop For each event
            Fetcher->>Fetcher: Strict Validation (Event ID, Home/Away, Mon–Sun Boundary, Status)
            Fetcher->>Fetcher: O(1) Indexed Team Rating Lookup + Memo Cache
            Fetcher->>Engine: runMatchPrediction(homeTeam, awayTeam, h2h)
            Engine-->>Fetcher: Dixon-Coles 1X2, xG, O/U 2.5, BTTS, Top Scores
        end
        alt Validated fixtures > 0
            Fetcher-->>Server: Verified Fixture[] + Source Breakdown
            Server->>Server: Update allFixturesCache & lastSyncDurationMs
        else Upstream failure (0 fixtures)
            Fetcher-->>Server: Empty array + isFixtureDataUnavailable = true
            Server->>Server: Preserve zero-fabrication rule (NO mock fallback)
        end
    end
```

---

## 3. Dixon-Coles Inference & AI Verification Gate

Match probabilities and AI narratives are strictly decoupled from fixture creation. The AI model can **never** invent, guess, or reconstruct a match fixture.

```mermaid
flowchart LR
    Req["Client Requests Analysis<br/>POST /api/analyze/:fixtureId"] --> Lookup{"Exists in Verified<br/>allFixturesCache?"}
    Lookup -->|"No"| Reject["HTTP 404<br/>FIXTURE_NOT_VERIFIED<br/>(AI Fabrication Blocked)"]
    Lookup -->|"Yes"| CacheHit{"Cached in<br/>aiReportsCache?"}
    CacheHit -->|"Yes"| ReturnCached["Return Cached Report<br/>(0 ms / 0 AI Tokens)"]
    CacheHit -->|"No"| KeyCheck{"GEMINI_API_KEY<br/>Configured?"}
    KeyCheck -->|"Yes"| CallGemini["Call Gemini Flash API<br/>with Verified Fixture &<br/>Dixon-Coles Context"]
    CallGemini -->|"Success"| StoreCache["Cache & Return<br/>AI Tactical Report"]
    CallGemini -->|"Quota / Network Error"| Fallback["Deterministic Statistical<br/>Report from Dixon-Coles"]
    KeyCheck -->|"No"| Fallback
    Fallback --> ReturnDet["Return Deterministic<br/>Tactical Breakdown"]
```

---

## 4. Frontend Code-Splitting & Rendering Pipeline

To keep initial page loads fast and interactions responsive across desktop and mobile devices, the React 19 frontend splits vendor dependencies, lazy-loads secondary tabs and modals, and defers search filtering.

```mermaid
flowchart TB
    Browser["Browser Requests /"] --> Entry["Core Bundle<br/>(App + Header + MatchPredictionsSummary)"]
    Entry --> ParallelFetch["Parallel Initial Requests<br/>GET /api/fixtures (Brotli/Gzip)<br/>GET /api/fixtures/verification-status<br/>GET /api/admin/settings"]

    subgraph Vendors["Vite Long-Term Cacheable Vendor Chunks"]
        VReact["vendor-react<br/>(react, react-dom)"]
        VIcons["vendor-icons<br/>(lucide-react)"]
        VCharts["vendor-charts<br/>(recharts — loaded only by ML/History/Compare)"]
        VMotion["vendor-motion<br/>(motion — loaded on demand)"]
    end

    Entry --> VReact
    Entry --> VIcons

    subgraph LazyRoutes["On-Demand Tab & Modal Chunks (React.lazy + Suspense)"]
        TabStandings["Standings / Compare Tabs"] -->|"Lazy Fetch"| TeamsAPI["GET /api/teams<br/>(Removed ~185KB static data from client bundle)"]
        TabML["ML Lab / History Tabs"] --> VCharts
        ModalAnalysis["MatchAnalysisModal"] -->|"Mounted only when fixture selected"| AnalyzeAPI["POST /api/analyze/:id"]
    end

    Entry -->|"Tab Click / Modal Open"| LazyRoutes
    ParallelFetch --> MemoPass["Single-Pass useMemo + useDeferredValue<br/>(Horizon Counts, Filter/Sort, Top Picks, KPIs)"]
    MemoPass --> MemoCards["React.memo FixtureCard & TeamLogo<br/>(loading='lazy', decoding='async')"]
```

---

## 5. Key Performance Optimizations

| Layer | Optimization | Architectural Impact |
|---|---|---|
| **Ingestion** | Parallel `Promise.allSettled` across all 7 leagues & matchday dates | Cuts full sync latency from 28 sequential HTTP round-trips down to ~2 concurrent round-trip waves |
| **Ingestion** | Dynamic rolling calendar window (replaces hardcoded date filters) | Always fetches current and upcoming verified matchdays across all seasons |
| **Concurrency** | In-flight sync deduplication (`activeSyncPromise`) + 60s background TTL loop | Prevents thundering-herd upstream fetches and keeps data fresh without blocking user requests |
| **Math Engine** | Precomputed `FACTORIAL_LUT` (0!–12!) + O(1) indexed team lookup maps | Eliminates repeated factorial loops and O(N) team scans per fixture |
| **Network** | Native Node `zlib` Brotli (`br`) & Gzip compression middleware on `/api/*` | Compresses JSON API payloads by ~70–85% with zero extra npm dependencies |
| **HTTP Caching** | `Cache-Control` with `stale-while-revalidate` + 1-year `immutable` `/assets` | Enables instant repeat navigation and CDN/browser edge caching |
| **Client Bundle** | Decoupled `leaguesConfig.ts` + lazy `/api/teams` + `React.lazy` tabs/modals + Vite `manualChunks` | Strips ~185 KB of static team/H2H tables and heavy chart libraries from initial page load |
| **UI Responsiveness** | `React.memo`, `useDeferredValue`, single-pass `useMemo`, `AbortController` | Eliminates stale race conditions, unnecessary re-renders, and typing lag during search/filtering |

---

## 6. Core REST API Surface

| Method | Endpoint | Caching / Behavior | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | No-store | Server status, `cachedFixturesCount`, `lastSyncDurationMs`, Gemini readiness |
| `GET` | `/api/fixtures/verification-status` | Live audit | Returns `STRICT_OFFICIAL_ONLY` policy proof and per-league verified counts |
| `GET` | `/api/fixtures` | `max-age=60, swr=120` + `br/gzip` | Returns verified Top 7 fixtures filtered by `leagueId`, `weekend`, `horizon` |
| `GET` | `/api/leagues` | `max-age=300, swr=600` + `br/gzip` | Returns Top 7 European leagues metadata |
| `GET` | `/api/teams` | `max-age=300, swr=600` + `br/gzip` | Lazy-loaded team directory (optional `?leagueId=`) for Standings & Compare |
| `GET` | `/api/standings/:leagueId` | `max-age=300, swr=600` + `br/gzip` | League table and standings ratings |
| `GET` | `/api/compare` | Live compute | Cross-league Dixon-Coles simulation (`?team1=ars&team2=rma`) |
| `POST` | `/api/analyze/:fixtureId` | Verified-ID gated + cached | Generates or retrieves cached Gemini / deterministic tactical breakdown |
| `POST` | `/api/jobs/trigger-refresh` | Deduplicated | Triggers a verified ESPN resync across all 7 leagues |
| `GET` | `/api/model/metrics` | Compressed JSON | Returns backtest Brier score, log-loss, calibration curve, and feature weights |
