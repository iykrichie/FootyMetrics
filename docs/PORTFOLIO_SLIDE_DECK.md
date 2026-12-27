<!--
  FootyMetrics — Verified Football Analytics & Probabilistic Predictions
  Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
  Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
  SPDX-License-Identifier: Apache-2.0
  Original Repository: https://github.com/iykrichie/FootyMetrics
-->

# FootyMetrics: Case Study, Architecture & Executive Slide Deck Content

> **Author:** Ikechukwu Mbaliri ([@iykrichie](https://github.com/iykrichie))  
> **Project:** FootyMetrics — Verified Probabilistic Football Analytics & AI-Augmented Tactical Intelligence  
> **Repository:** [github.com/iykrichie/FootyMetrics](https://github.com/iykrichie/FootyMetrics)  
> **License:** Apache-2.0 with Mandatory Attribution ([LICENSE](../LICENSE) | [NOTICE](../NOTICE) | [COPYRIGHT.md](../COPYRIGHT.md))  
> **Purpose:** Portfolio case study & slide-by-slide source deck designed for **Hiring Managers**, **Staff/Principal Engineers**, **Applied ML Scientists**, and **Quantitative Researchers**.

> **How to use this document as a Slide Deck:**  
> Every numbered section (`Slide 01` – `Slide 14`) is separated by `---` and structured with **Headline**, **Core Narrative**, **Visual / Mermaid Diagram**, **Data Callouts**, and **Presenter Talking Points**. You can paste this file directly into **Gamma**, **Marp**, **Reveal.js**, **Slidev**, **Notion**, or **Google Slides / Pitch** to generate a polished executive presentation, or showcase it directly on GitHub where all Mermaid diagrams and LaTeX math render natively.

---

## Slide 01 — Title & Executive Thesis

### FootyMetrics: Production-Grade Probabilistic Sports Analytics Built with Disciplined AI-Augmented Engineering

**Tagline:** *Zero fabricated fixtures. Classical statistical rigor. Transparent 90-day live backtesting. Modern full-stack speed.*

| Dimension | Proof Point |
| :--- | :--- |
| **Domain Coverage** | Top 7 European Football Leagues (Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Eredivisie, Liga Portugal) |
| **Quantitative Core** | Dixon-Coles (1997) Bivariate Poisson ($7 \times 7$ score matrix) + $O(1)$ factorial LUT + multi-market marginalization |
| **Live Audit Trail** | Rolling **90-day** live ESPN completed-match ledger (**661+ verified matches**, auto-graded on top model pick) |
| **AI Safety Pattern** | **Verified-ID AI Firewall** — LLMs explain verified fixtures only; `404 FIXTURE_NOT_VERIFIED` blocks hallucinated matches |
| **Performance** | `~370 ms` active-week sync across 7 leagues · `~134 ms` warm 90-day incremental sync · `~75–85%` Brotli JSON savings |
| **Engineering Method** | Structured **Human-Led Vibe Coding** — architecting constraints, auditing math & APIs, and shipping production systems at 10× velocity |

**Suggested Slide Visual:** Split hero layout — left side shows the clean FootyMetrics dark/light dashboard KPI strip and fixture matrix; right side highlights the 3 architectural pillars: **Statistical Rigor × Data Integrity × AI-Augmented Velocity**.

> **Speaker Notes:**  
> *"Most AI sports apps fail for two reasons: they ask an LLM to guess fixtures and scores—creating hallucinations—or they showcase cherry-picked static screenshots that break in production. FootyMetrics demonstrates how I combine classical probabilistic modeling, strict systems engineering guardrails, and structured AI-assisted development ('vibe coding' with senior-level architectural oversight) to ship a self-auditing, verifiable analytics product."*

---

## Slide 02 — The Problem & Why Most AI Analytics Prototypes Fail

### Bridging the Gap Between "Demo Ware" and Auditable Decision Systems

When evaluating analytics platforms and AI-built applications, technical leaders routinely encounter four systemic failure modes:

| Failure Mode | Typical AI Prototype Behavior | FootyMetrics Production Solution |
| :--- | :--- | :--- |
| **1. LLM Hallucination** | Prompting an LLM for "this weekend's games" invents fixtures, wrong kickoff times, or outdated squads. | **Strict Verified-Only Ingestion:** Only official ESPN Scoreboard event IDs enter the cache; AI is strictly barred from fixture creation. |
| **2. Black-Box Predictions** | Outputs arbitrary percentages ("78% Home Win") with no coherent joint probability distribution. | **Mathematically Coherent Engine:** Every 1X2, Double Chance, O/U, and BTTS probability derives from one normalized Dixon-Coles scoreline matrix. |
| **3. Stale / Cherry-Picked History** | Hardcoded static records showing fake "+18.4u profit" from months ago. | **Live 90-Day Self-Audit:** Automatically fetches and grades every completed ESPN match over the last 90 days—reporting real strike rates *and* real P&L transparently. |
| **4. Unoptimized Vibe-Coded Sprawl** | Bloated single-bundle SPAs, redundant upstream API calls, client-exposed secrets, and broken container builds. | **Production Hardening:** Code-split React 19 SPA, native `zlib` Brotli/Gzip, in-flight promise deduplication, server-side Gemini proxy, and multi-stage Node 22 Docker builds. |

**Suggested Slide Visual:** 2×2 comparison matrix contrasting **"Prompt-Only Prototype"** (red callouts) against **"FootyMetrics Verified Architecture"** (emerald callouts).

> **Speaker Notes:**  
> *"I designed FootyMetrics around a core principle from quantitative research and reliability engineering: separate factual truth, mathematical inference, and natural-language explanation into isolated layers with enforceable contracts."*

---

## Slide 03 — End-to-End System Architecture

### Unified Full-Stack Intelligence Pipeline (Express + Node 22 + React 19 + ESPN + Gemini)

```mermaid
flowchart TB
    subgraph External["External Verified Data & AI Providers"]
        ESPN["Official ESPN Scoreboard API<br/>(Top 7 European Leagues)"]
        Gemini["Google Gemini Flash API<br/>(@google/genai Server-Side SDK)"]
    end

    subgraph Backend["Express.js Intelligence Server (server.ts -> dist/server.cjs)"]
        WeekSync["Active Mon–Sun Fixture Sync<br/>Promise.allSettled + In-Flight Dedupe"]
        HistSync["90-Day Completed Match Sync<br/>16-Worker Pool + Immutable Day Cache"]
        Validate["Strict Integrity Validator<br/>(Event ID, Teams, UTC Bounds, FT Score)"]
        Math["Dixon-Coles & Multi-Market Engine<br/>(O(1) Factorial LUT + 7x7 Score Matrix)"]
        MemCache["In-Memory Verified Caches<br/>(Weekly Slate + 90-Day Graded Ledger)"]
        AIGate["Verified-ID AI Firewall<br/>(Rejects Unverified IDs with HTTP 404)"]
        ReportCache["AI Tactical Report Cache<br/>(Zero-Token Repeat Reads)"]
        API["REST API Layer (/api/*)<br/>Native zlib Brotli/Gzip + SWR Headers"]
    end

    subgraph Client["Code-Split React 19 + Tailwind v4 SPA"]
        Shell["Eager Core Shell<br/>Monday–Sunday Slate + Live KPI Strip"]
        LocalCache["Versioned Browser Persistence<br/>(footymetrics_verified_history_v2)"]
        LazyTabs["React.lazy Analytical Views<br/>90-Day Ledger | Standings | Compare | ML Lab"]
        LazyModals["On-Demand React.lazy Modals<br/>Deep Match Analysis | Docs | Admin"]
    end

    ESPN -->|"Concurrent League Fetches"| WeekSync
    ESPN -->|"Calendar Discovery + Day Pool"| HistSync
    WeekSync --> Validate
    HistSync --> Validate
    Validate -->|"Verified Events Only"| Math
    Math --> MemCache
    MemCache --> API
    API -->|"Brotli / Gzip JSON"| Shell
    API -->|"SWR Sync + Hydration"| LocalCache
    LocalCache <--> LazyTabs

    LazyModals -->|"POST /api/analyze/:id"| AIGate
    AIGate -->|"Verify ID Exists"| MemCache
    AIGate --> ReportCache
    ReportCache -->|"Cache Miss"| Gemini
    Gemini -->|"Structured Tactical JSON"| ReportCache
    ReportCache --> LazyModals
```

**Architectural Highlights:**
- **Zero-Database Friction, Production Speed:** Dual-layer persistence pairs an auto-refreshing server memory cache with versioned client `localStorage` hydration (`footymetrics_verified_history_v2`), delivering instant cold UI loads while remaining statelessly deployable to Cloud Run or Docker.
- **Single-Origin Full-Stack Security:** API keys (`GEMINI_API_KEY`) never touch browser bundles; all AI calls pass through server-side Express routes.

> **Speaker Notes:**  
> *"Notice how every boundary has a single responsibility. ESPN is the sole source of match truth. Our TypeScript Dixon-Coles engine computes deterministic probabilities. Gemini Flash is strictly gated behind a verified-ID firewall and a server-side token cache."*

---

## Slide 04 — Quantitative Core: Dixon-Coles Bivariate Poisson Modeling

### Turning Team Strength Vectors into Coherent Joint Probability Distributions

Standard independent Poisson models systematically underestimate low-scoring draws (`0-0`, `1-1`) and tight `1-0` / `0-1` results in elite European football. FootyMetrics implements the **Dixon-Coles (1997)** bivariate correction over a $7 \times 7$ goal lattice ($x, y \in \{0,\dots,6\}$):

$$P(X = x, Y = y) = \tau_{\lambda,\mu}(x, y) \cdot \frac{\lambda^x e^{-\lambda}}{x!} \cdot \frac{\mu^y e^{-\mu}}{y!}$$

Where the low-score correlation adjustment factor $\tau_{\lambda,\mu}(x, y)$ (calibrated at $\rho = -0.11$) corrects dependency in the upper-left corner of the scoreline matrix:

$$\tau_{\lambda,\mu}(x, y) = \begin{cases} 1 - \lambda \mu \rho & \text{if } x = 0, y = 0 \\ 1 + \mu \rho & \text{if } x = 1, y = 0 \\ 1 + \lambda \rho & \text{if } x = 0, y = 1 \\ 1 - \rho & \text{if } x = 1, y = 1 \\ 1 & \text{otherwise} \end{cases}$$

```mermaid
flowchart LR
    Inputs["Team Feature Vectors<br/>Attack/Defense Ratings, xG/xGA,<br/>Home Advantage, H2H, Form"] --> Lambdas["Expected Goal Intensities<br/>Home λ & Away μ"]
    Lambdas --> Matrix["Dixon-Coles 7×7 Matrix<br/>O(1) Factorial LUT + τ(x,y)<br/>Normalized Joint Distribution"]
    Matrix --> M1["1X2 Match Winner<br/>Σ(x>y), Σ(x=y), Σ(x<y)"]
    Matrix --> M2["Double Chance<br/>1X, 2X, 12"]
    Matrix --> M3["Goal Totals<br/>O/U 1.5, 2.5, 3.5"]
    Matrix --> M4["BTTS (GG / NG)<br/>Σ(x≥1 ∧ y≥1)"]
    M1 & M2 & M3 & M4 --> Ranker["Confidence & Fair-Odds Ranker<br/>Selects bestRecommendedBet<br/>+ Risk Tier & Fair Decimal Odds"]
```

**Why Researchers Appreciate This Design:**
1. **Cross-Market Mathematical Coherence:** Because 1X2, Double Chance, O/U 1.5/2.5/3.5, and BTTS are all marginalized from the *exact same normalized joint probability table*, impossible arbitrage contradictions (e.g., $P(\text{1X}) \neq P(1) + P(X)$) cannot occur.
2. **Sub-Millisecond Compute:** Precomputed `FACTORIAL_LUT` (`0!` to `12!`) eliminates recursive overhead, allowing real-time scoring of **661+ historical matches in milliseconds**.
3. **Explainable Feature Decomposition:** Alongside probabilities, the engine emits structured `topFactors` (xG differential, defensive solidity, H2H goal tempo, home advantage) and confidence intervals.

> **Speaker Notes:**  
> *"Instead of training an opaque classifier for each betting market independently—which often produces incoherent probabilities across 1X2 and totals—I modeled the joint scoreline distribution directly via Dixon-Coles. Every downstream market and fair-odds price flows consistently from that single matrix."*

---

## Slide 05 — Solving Real-World Data Engineering Problems: The 90-Day Verified Pipeline

### Overcoming Upstream API Constraints Without Sacrificing Latency or Integrity

During development, live API probing uncovered a critical upstream quirk: **ESPN's Soccer Scoreboard API does not support hyphenated date ranges** (`?dates=YYYYMMDD-YYYYMMDD` returns empty payloads). Across 7 leagues and 90 days, naive daily polling would require **630+ sequential HTTP calls**, causing multi-minute timeouts.

**The Engineered Solution — 3-Stage Parallel Discovery & Immutable Day Caching:**

```mermaid
sequenceDiagram
    autonumber
    participant Client as Browser / 5-Min Loop
    participant Server as Express Server (server.ts)
    participant Pool as 16-Worker Concurrency Pool
    participant Cache as COMPLETED_MATCHDAY_CACHE
    participant ESPN as ESPN Scoreboard API (7 Leagues)
    participant Grader as Dixon-Coles + Deterministic Grader

    Client->>Server: GET /api/predictions/history (or POST /sync)
    Server->>ESPN: Phase 1: Parallel GET /scoreboard (7 leagues)
    ESPN-->>Server: leagues[0].calendar (exact active matchdays: ~231 vs 630 days)
    Server->>Server: Filter calendar to rolling 90-day UTC window

    loop For each (league, matchday) via 16-worker pool
        alt Matchday < yesterday UTC AND cached
            Pool->>Cache: O(1) Memory Hit (0 network I/O)
            Cache-->>Pool: Finalized ESPN Event[]
        else Cold load OR within last 48h UTC
            Pool->>ESPN: GET /scoreboard?dates=YYYYMMDD
            ESPN-->>Pool: Official Events (filter state==='post' && completed===true)
            opt Matchday < yesterday UTC
                Pool->>Cache: Freeze into immutable day cache
            end
        end
    end

    Server->>Grader: Run Dixon-Coles model -> select top pick -> grade vs official FT score
    Grader-->>Server: 661+ Verified PredictionHistoryRecord[] + Summary Metrics
    Server-->>Client: Brotli-Compressed JSON + SWR Headers (134ms warm sync)
```

**Measured Engineering Impact:**
- **63% Fewer Upstream Calls:** Calendar discovery collapses 630 theoretical league-days into **~231 actual matchdays**.
- **20× Faster Warm Refreshes:** Finalized matchdays older than 48h UTC are treated as immutable, so 5-minute background refreshes only query the last 2 UTC calendar days (**2.66s cold → 134ms warm**).
- **100% Traceable Ledger:** Every graded row stores its `verification.sourceEventId` (ESPN Event ID), UTC timestamp, official full-time score, expected goals, and deterministic outcome (`WON` / `LOST`).

> **Speaker Notes:**  
> *"This is one of my favorite systems engineering wins in the project. By inspecting raw ESPN payloads rather than guessing, I leveraged ESPN's built-in league calendar metadata and the immutability of finalized past matchdays to make a 90-day, 7-league historical audit run in 134 milliseconds on incremental refresh."*

---

## Slide 06 — Transparent Quantitative Auditing & Intellectual Honesty

### Real 90-Day Verified Backtest Results (Top 7 European Leagues)

Rather than displaying fabricated accuracy badges, FootyMetrics continuously audits its own top model pick (`bestRecommendedBet`) against official ESPN full-time scores across all 7 leagues.

**Live Audited Snapshot (Rolling 90-Day Window: Oct–Dec 2026 · 661 Settled Official Matches):**

| League | Verified Matches | Wins | Losses | Audited Strike Rate |
| :--- | :---: | :---: | :---: | :---: |
| **Premier League** | 117 | 98 | 19 | **83.8%** |
| **Bundesliga** | 90 | 74 | 16 | **82.2%** |
| **La Liga** | 103 | 84 | 19 | **81.6%** |
| **Serie A** | 110 | 88 | 22 | **80.0%** |
| **Eredivisie** | 88 | 70 | 18 | **79.5%** |
| **Ligue 1** | 81 | 64 | 17 | **79.0%** |
| **Liga Portugal** | 72 | 56 | 16 | **77.8%** |
| **Aggregate (Top 7)** | **661** | **534** | **127** | **80.8%** |

**Critical Quantitative Insight (For Researchers & Quant Reviewers):**
- **Strike Rate vs. Expected Value (EV):** Selecting the *highest-confidence* market (`Over 1.5 Goals`: 546 picks @ 80.8%; `Double Chance 1X/2X`: 115 picks @ 80.9%) achieves a strong **80.8% hit rate** with a longest streak of **20 consecutive wins**, yet exhibits **negative flat-stake ROI (-6.2% / -41.21u)** at short average decimal odds (`1.16`).
- **Why Showing Negative ROI Matters:** In quantitative finance and sports modeling, **hit rate alone is a classic trap**—a 1.16-odds favorite requires an `86.2%` break-even probability. Exposing both strike rate *and* unit P&L honestly demonstrates calibration discipline and naturally frames the next research iteration: **Kelly Criterion staking + EV-threshold filtering** ($\text{Model Prob} \times \text{Market Odds} > 1.03$) rather than pure max-confidence selection!

> **Speaker Notes:**  
> *"Hiring managers in ML and quant research immediately notice when an engineer understands calibration vs. accuracy. Our live audit shows an 80.8% hit rate at 1.16 average odds—which produces negative flat-unit ROI. Surfacing that truth transparently instead of hiding it proves statistical maturity and reveals the exact next optimization lever: edge-weighted EV selection instead of raw confidence maximization."*

---

## Slide 07 — The Verified-ID AI Firewall (Preventing LLM Hallucination)

### Deterministic Math + Bounded Generative Reasoning

In FootyMetrics, **Google Gemini Flash (`@google/genai`)** is never treated as an oracle of facts. It operates exclusively as a **structured tactical synthesizer** constrained by verified context and a strict schema.

```mermaid
flowchart LR
    Req["User Opens Match Analysis<br/>POST /api/analyze/:fixtureId"] --> Gate{"Exists in Verified<br/>allFixturesCache?"}
    Gate -->|"No"| Block["HTTP 404<br/>FIXTURE_NOT_VERIFIED<br/>(Hallucination Blocked)"]
    Gate -->|"Yes"| Cache{"Cached in<br/>aiReportsCache?"}
    Cache -->|"Yes"| Hit["Instant Return<br/>(0 ms / 0 AI Tokens)"]
    Cache -->|"No"| Key{"GEMINI_API_KEY<br/>Configured?"}
    Key -->|"Yes"| LLM["Gemini Flash Server Proxy<br/>Structured JSON Schema<br/>+ Verified xG & H2H Context"]
    LLM -->|"Success"| Store["Cache & Return<br/>Tactical Breakdown"]
    LLM -->|"Quota / Network Error"| Fallback["Deterministic Statistical Report<br/>(Derived Purely from Dixon-Coles)"]
    Key -->|"No"| Fallback
    Fallback --> Store
```

**AI Engineering Guardrails Implemented:**
1. **Hard Verification Gate:** Any analysis request for an unknown or fabricated `fixtureId` is rejected immediately with HTTP `404 FIXTURE_NOT_VERIFIED`.
2. **Strict Structured Output Schema:** Enforces typed JSON fields (`tacticalSummary`, `keyMatchups`, `statisticalAnomalies`, `upsetWatch`, `modelConfidenceAnalysis`, `keyTacticalDrivers`, `predictedMatchFlow`).
3. **Token & Cost Optimization:** In-memory report caching serves repeated views of the same fixture at **0 API tokens** and tracks estimated USD savings in the Admin telemetry panel.
4. **Graceful Degradation:** If `GEMINI_API_KEY` is absent or upstream quota is exhausted, the server automatically synthesizes a deterministic tactical report directly from Dixon-Coles metrics—zero broken UI states.

> **Speaker Notes:**  
> *"This pattern is directly transferable to enterprise AI in fintech, healthcare, or legal tech: ground the LLM in verified database IDs, enforce strict JSON response schemas, cache repeat inferences to control unit economics, and always design a deterministic fallback."*

---

## Slide 08 — Product UX, Responsive Design & Calendar Discipline

### High-Density Analytical Craft Across Desktop, Tablet & Mobile

Great quantitative engines fail if users cannot scan signal cleanly. FootyMetrics applies strict **SaaS dashboard editorial principles**:

- **Strict Monday–Sunday UTC Matchweek Scope:**
  - Standardized calendar math (`dateUtils.ts`) pins the active matchweek strictly to **7 calendar days (Monday–Sunday UTC)**, resolving off-by-one timezone shifts and ensuring every day-of-week filter chip displays exact fixture counts on initial paint (zero click-to-discover bugs).
- **Zero Horizontal Scroll Overflow & Responsive Dual Views:**
  - Desktop users toggle seamlessly between a compact **Analytical Table View** (structured single-row density, tabular numerals via `font-num`, zero cramped horizontal clipping) and a responsive **Card Grid**.
  - Mobile users get a dedicated bottom navigation bar, fluid stacking, and `≥ 44px` touch targets.
- **Visual Restraint & Scannability:**
  - Single-elevation `1px` hairline cards, high-contrast light/dark mode persistence, zero visual clutter or pill-badge overload, and progressive `30-row` pagination on the 661-match audit ledger (`Load More Matches`).
- **Interactive Analytical Suite (7 Modular Workspaces):**
  1. **Weekly Fixtures & Predictions** (Active Mon–Sun slate, instant day/league/search filters)
  2. **90-Day Verified Prediction History** (Cumulative P&L AreaChart, Top 7 League Audit Strip, Market Accuracy, CSV Export, expandable post-match Dixon-Coles breakdown)
  3. **League Standings** (On-demand `/api/teams` hydration)
  4. **Cross-League Team Comparison** (Radar & side-by-side xG/form vectors)
  5. **AI Match Reports Digest** (Highest confidence, upset watch, most balanced)
  6. **ML Model Diagnostics Lab** (Calibration & feature importance telemetry)
  7. **In-App Architecture & API Docs**

> **Speaker Notes:**  
> *"Every UI decision serves data legibility: tabular numerals align vertical columns, day chips show accurate match counts immediately because we fetch the full Mon–Sun league slate and filter client-side with `useMemo` and `useDeferredValue`, and heavy analytics tabs load lazily on demand."*

---

## Slide 09 — Full-Stack Performance & Production Hardening

### Engineering for Sub-Second Perceived Speed and Reliable Cloud Deployment

| Optimization Layer | Concrete Implementation in FootyMetrics | Measurable Outcome |
| :--- | :--- | :--- |
| **Bundle & Code Splitting** | Vite manual vendor chunks (`vendor-react`, `vendor-charts`, `vendor-icons`, `vendor-motion`) + `React.lazy` on 6 tabs & 4 modals | Lean initial dashboard shell; Recharts (`454 KB`) never blocks First Contentful Paint |
| **Network Payload Compression** | Custom zero-dependency `node:zlib` middleware auto-negotiating **Brotli (`br`)** and **Gzip** on JSON ≥ 1 KB | **~70–85% payload reduction** on fixture & 661-match history responses |
| **HTTP & Client Caching** | `Cache-Control: public, max-age=120, stale-while-revalidate=300` + versioned `localStorage` (`v2`, auto-purges stale legacy keys) | Instant repeat loads & zero stale mock-data leakage |
| **Concurrency & Resilience** | In-flight promise deduplication (`activeSyncPromise`, `activeHistorySyncPromise`) + `AbortController` request cancellation | Eliminates thundering-herd upstream bursts & race conditions on fast clicks |
| **Production Runtime Hygiene** | `esbuild` single-file `dist/server.cjs` + **lazy dynamic `import('vite')` in dev only** + multi-stage `node:22-alpine` non-root Docker image | Zero Vite runtime footprint in production; clean Cloud Run & Docker healthchecks |

**Suggested Slide Visual:** Horizontal bar chart comparing **Cold 90-Day Sync (`2,661 ms`)** vs. **Warm Incremental Sync (`134 ms`)** and **Uncompressed JSON** vs. **Brotli Compressed JSON**.

> **Speaker Notes:**  
> *"When I noticed Vite was statically imported at the top of `server.ts`, I refactored it to a dynamic import inside the non-production branch and removed the duplicate dependency from `package.json`. Details like that—plus native Brotli compression and non-root Alpine containers—separate production engineering from prototype scripts."*

---

## Slide 10 — My AI-Augmented Engineering Process ("Disciplined Vibe Coding")

### How I Direct AI as a Force Multiplier Without Surrendering Engineering Ownership

"Vibe coding" gets a bad reputation when developers treat LLMs as autopilot. My workflow treats AI as a **high-speed implementation engine governed by human architectural rigor, live verification, and adversarial debugging**:

```mermaid
flowchart TB
    S1["1. Domain & Math Specification<br/>Define Dixon-Coles equations, Mon–Sun UTC bounds,<br/>and Strict Zero-Fabrication policy BEFORE coding"]
    S2["2. Architecture & Contract Design<br/>Set system boundaries: Express proxy, typed TS interfaces,<br/>AI Verification Gate, and UI design standards"]
    S3["3. High-Velocity AI Pair Execution<br/>Rapidly scaffold full-stack modules, Recharts dashboards,<br/>and multi-stage Docker configs in structured iterations"]
    S4["4. Adversarial Live Auditing<br/>Inspect raw ESPN payloads, run live endpoint assertions,<br/>verify TypeScript strict lint + production bundle boots"]
    S5["5. Root-Cause Hardening & IP Governance<br/>Fix real edge cases discovered in live tests;<br/>add Apache-2.0, NOTICE, CITATION.cff & docs"]

    S1 --> S2 --> S3 --> S4 --> S5
    S4 -.->|"Edge Case Caught -> Refine Spec"| S2
```

### Real Bugs Caught & Fixed Through Adversarial Verification (Not Blind Acceptance)

| What Happened During Build | How I Diagnosed & Fixed It | Engineering Skill Demonstrated |
| :--- | :--- | :--- |
| **1. Stale August History & Legacy Cache** | Traced hardcoded `DEFAULT_PREDICTION_HISTORY` + old `localStorage` key; replaced with live 90-day ESPN sync & versioned `v2` cache that auto-purges legacy keys. | End-to-end state & cache invalidation |
| **2. ESPN Range Query Silent Failure** | Live Node fetch test proved `?dates=YYYYMMDD-YYYYMMDD` returned empty payloads; engineered calendar discovery + 16-worker day pool + immutable day cache. | Empirical API debugging & concurrency design |
| **3. Missing `OVER_UNDER_1_5` in Market Audit** | Live JSON verification revealed `marketBreakdown` summed to 115 instead of 661 because `OVER_UNDER_1_5` wasn't enumerated; fixed summary aggregator & UI filter immediately. | Data reconciliation & invariant testing |
| **4. Day-of-Week Count Drop & Timezone Drift** | Standardized `dateUtils.ts` on UTC calendar arithmetic and switched to full-week league fetch + instant client-side day filtering. | Temporal edge-case & UX correctness |
| **5. Production Runtime Vite Leakage** | Audited `dist/server.cjs` externals and `Dockerfile`; lazy-loaded `vite` only in dev and aligned container runtime to Node 22 Alpine. | Cloud Run / DevOps production readiness |

> **Speaker Notes:**  
> *"This slide is the clearest signal of how I work with AI. AI accelerates code generation dramatically, but the value I bring is knowing what invariants to assert—like checking whether the market breakdown sums to 661 total records, probing raw upstream APIs, and enforcing mathematical coherence."*

---

## Slide 11 — Open-Source Governance, IP Protection & Engineering Professionalism

### Treating a Portfolio Project Like a Real Public Software Product

Because FootyMetrics is published publicly on GitHub, I engineered full open-source legal, attribution, and academic citation infrastructure:

- **`LICENSE` (Apache-2.0):** Permissive commercial-friendly license with explicit patent grant and copyright preservation.
- **`NOTICE` (§4(d) Mandatory Attribution):** Legally requires forks and derivative works to retain attribution to **Ikechukwu Mbaliri (`@iykrichie`)** and the original repository.
- **`CITATION.cff`:** GitHub-native citation metadata enabling researchers and analysts to cite the model and repository cleanly in BibTeX / APA format.
- **`COPYRIGHT.md` & `CONTRIBUTING.md`:** Clear design-concept rights, brand guidelines, and contributor PR standards.
- **Runtime & Build Provenance:**
  - Standardized `SPDX-License-Identifier: Apache-2.0` headers across source files.
  - Automated `/*! FootyMetrics | Copyright ... */` banners injected into both Vite frontend bundles and `esbuild` server builds.
  - HTTP `X-Copyright` and `X-License` response headers on `/api/*` endpoints.

> **Speaker Notes:**  
> *"Great engineers think beyond code—they care about documentation, reproducibility, Docker ergonomics, licensing, and clear ownership. Anyone cloning this repo can spin it up with one `docker compose up` command or read full architectural specs in `ARCHITECTURE.md` and `MODEL_SPECIFICATION.md`."*

---

## Slide 12 — Quantitative & Technical Roadmap (Next Research Frontiers)

### How FootyMetrics Evolves from Probabilistic Dashboard to Alpha-Seeking Research Platform

```mermaid
flowchart LR
    Now["Current v1.0 (Shipped)<br/>Dixon-Coles 7x7 Matrix<br/>90-Day Live ESPN Audit<br/>Verified-ID Gemini Proxy"] --> P2["Phase 2: Calibration & EV<br/>Time-Decayed MLE (ξ decay)<br/>Brier Score & Log-Loss Tracking<br/>Positive-EV Market Selector"]
    P2 --> P3["Phase 3: Portfolio Staking<br/>Fractional Kelly Criterion<br/>Closing Line Value (CLV)<br/>Multi-Bookmaker Odds Feed"]
    P3 --> P4["Phase 4: Hybrid ML Ensemble<br/>Dixon-Coles + XGBoost/LightGBM<br/>Lineup/Injury Features<br/>Persistent PostgreSQL Warehouse"]
```

1. **Time-Weighted Maximum Likelihood Estimation (MLE):** Replace static rating baselines with exponentially time-decayed team attack/defense parameter fitting ($\phi(t) = e^{-\xi t}$) refreshed weekly from the 90-day ESPN match store.
2. **Proper Scoring Rules in ML Lab:** Compute live **Brier Score**, **Ranked Probability Score (RPS)**, and **Log-Loss** directly from the 661+ settled ESPN matches to measure true probabilistic calibration.
3. **Expected Value (EV) & Fractional Kelly Filtering:** Shift top-pick selection from max-confidence (`1.16` avg odds) to positive-edge selection ($\text{EV} = p \cdot O - 1 > 0.03$) to target positive long-term ROI.
4. **Hybrid Gradient-Boosted Ensemble:** Combine Dixon-Coles baseline probabilities with tactical & squad-availability features (injuries, rest days, travel distance) using regularized ensemble stacking.

> **Speaker Notes:**  
> *"If a quantitative researcher asks me 'what would you build next?', the answer is crystal clear: proper scoring rules like RPS and Brier score on our live 90-day dataset, time-decayed MLE parameter fitting, and EV-filtered fractional Kelly sizing."*

---

## Slide 13 — Tech Stack & Skills Matrix

### Full-Spectrum Ownership: Math, Backend, Frontend, AI & DevOps

| Capability Pillar | Technologies & Patterns Demonstrated |
| :--- | :--- |
| **Quantitative & ML Modeling** | Dixon-Coles Bivariate Poisson, Monte Carlo Simulation, Expected Goals (xG), Fair Odds & Multi-Market Marginalization, Live Backtesting & Audit Analytics |
| **AI Engineering** | `@google/genai` (Gemini Flash), Verified-ID Anti-Hallucination Firewall, Structured JSON Schema Enforcement, Token Caching, Deterministic Fallbacks, Disciplined AI-Augmented Engineering |
| **Backend & Data Engineering** | Node.js 22, TypeScript, Express.js, Parallel `Promise.allSettled` Pipelines, Bounded Concurrency Pools, Immutable Matchday Caching, Native `node:zlib` Brotli/Gzip, SWR Caching |
| **Frontend & Data Visualization** | React 19, Vite 6, Tailwind CSS v4, Recharts (`AreaChart`), `React.lazy` Code Splitting, `useDeferredValue`, `AbortController`, Responsive Dark/Light Editorial Design |
| **DevOps & Governance** | Multi-Stage Docker (`node:22-alpine`, non-root user, dynamic healthcheck), Docker Compose, `esbuild` Server Bundling, Cloud Run Deployment, Apache-2.0 / `NOTICE` / `CITATION.cff` |

---

## Slide 14 — Summary & Contact

### Why This Project Reflects How I Build

- **I think in systems and invariants** — separating verified truth, statistical inference, and generative explanation.
- **I respect mathematical honesty** — auditing live results transparently across 661+ matches rather than hiding behind vanity demos.
- **I wield AI with engineering discipline** — using AI to accelerate execution while personally owning architecture, debugging, performance, and production hardening.

**Explore & Connect:**
- **Author:** Ikechukwu Mbaliri (`@iykrichie`)
- **GitHub Repository:** [github.com/iykrichie/FootyMetrics](https://github.com/iykrichie/FootyMetrics)
- **Website:** [vantageark.com.ng](https://vantageark.com.ng)
- **Email:** `mbaliri.ikechukwu@gmail.com`
- **Deep-Dive Docs in Repo:** [`ARCHITECTURE.md`](./ARCHITECTURE.md) · [`MODEL_SPECIFICATION.md`](./MODEL_SPECIFICATION.md) · [`LOCAL_SETUP.md`](./LOCAL_SETUP.md) · [`DEPLOYMENT.md`](./DEPLOYMENT.md)
