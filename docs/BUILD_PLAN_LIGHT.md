# ⚡ FootyMetrics Lite — Minimalist Rebuild Plan & Execution Blueprint

This build plan guides you through rebuilding a **lightweight, ultra-fast, and maintainable version** of FootyMetrics (**FootyMetrics Lite**). It preserves the core value—**verified Top 7 European football fixtures, exact Dixon-Coles match probabilities, native Brotli/Gzip compression, and optional Gemini AI tactical analysis**—while cutting ~75% of the boilerplate, dependencies, and secondary modules.

```mermaid
flowchart LR
    ESPN["Official ESPN API<br/>(7 Leagues)"] -->|"Parallel Promise.allSettled"| Feed["espnFeed.ts<br/>Strict Validator"]
    Feed --> Math["poissonModel.ts<br/>Exact 7×7 Dixon-Coles (O(1) LUT)"]
    Math --> Server["server.ts (~160 lines)<br/>4 Routes + zlib br/gzip + TTL Cache"]
    Server <-->|"Verified-ID Gate"| Gemini["Optional Gemini Flash"]
    Server -->|"Compressed JSON"| UI["Single-Page React 19 UI<br/>(App + FixtureCard + MatchModal)"]
```

---

## 🎯 1. Scope Reduction: Full App vs. Light Version

| Capability | Full Version (`FootyMetrics v2.0.0`) | Light Version (`FootyMetrics Lite`) |
|---|---|---|
| **Leagues & Data Integrity** | Top 7 European leagues via dual-host ESPN API + 180-day match store + live DraftKings odds | **Keep**: Top 7 leagues via parallel ESPN API + compact team ratings lookup (~140 teams JSON) with **Strict Verified-Only** rule |
| **Math Engine** | Time-weighted Dixon-Coles MLE (`dc-mle-v2`) + adaptive L2 + walk-forward Temperature Scaling + `+5% EV` / Quarter-Kelly | **Simplify**: Exact analytical **Dixon-Coles 7×7 bivariate Poisson matrix** (static ratings, zero MLE training loop) |
| **AI Match Reports** | Unlocked Gemini Flash + deep structured schema + cached digest | **Keep (Optional)**: Single `/api/analyze/:id` endpoint using `@google/genai` with clean deterministic fallback if `GEMINI_API_KEY` is absent |
| **Frontend Views** | Code-split SPA (Dashboard, 90-Day History, Standings, Compare, AI Digest, Footer Model Lab), Recharts, Motion | **Simplify**: Single-page dashboard with 3 components (`App`, `FixtureCard`, `MatchModal`) using pure Tailwind CSS |
| **Backend API** | 20+ routes in `server.ts` (Model Lab, Retrain, History, `scrypt` Admin Auth) + zlib compression + SWR caching | **Simplify**: 4 focused routes in `server.ts` (~160 lines) while keeping native `node:zlib` Gzip/Brotli compression |
| **Removed Modules** | Owner Admin Portal, Ad Banners, ML Model Lab & Market Edge Scanner, 90-Day Prediction History Ledger, Team Comparison Radar, League Standings Table, In-App Docs Modal | **Cut completely** (can be added back later as lazy plugins if needed) |
| **Dependencies** | 11 runtime packages (incl. `recharts`, `motion`) | **Slim down** to 6 runtime packages (`express`, `react`, `react-dom`, `lucide-react`, `@google/genai`, `dotenv`) |

---

## 📁 2. Target Repository Structure (~10 Core Files)

```text
footymetrics-lite/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── .env.example
├── Dockerfile
├── server.ts                       # Express server, 4 API routes, Vite dev middleware
└── src/
    ├── main.tsx                    # React entrypoint
    ├── index.css                   # Tailwind v4 (@import "tailwindcss";)
    ├── types.ts                    # Minimal shared interfaces (~80 lines)
    ├── lib/
    │   ├── poissonModel.ts         # Exact Dixon-Coles 7x7 matrix & markets (~110 lines)
    │   └── espnFeed.ts             # Verified ESPN Scoreboard fetcher & validator (~140 lines)
    ├── data/
    │   └── teamRatings.ts          # Compact attack/defense baseline ratings by team name/abbr
    ├── App.tsx                     # Main shell: league filter, week selector, fixture grid, modal
    └── components/
        ├── FixtureCard.tsx         # Match card with 1X2 bars, xG, top pick & verified badge
        └── MatchModal.tsx          # Scoreline probability grid + AI/statistical breakdown
```

---

## 🛠️ Phase 1: Project Initialization & Slim Dependencies

### Step 1.1: Initialize `package.json`
Remove `recharts`, `motion`, and unused tooling. Keep React 19, Vite, Tailwind v4, Express, Lucide icons, and `@google/genai`.

```json
{
  "name": "footymetrics-lite",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx server.ts",
    "build": "vite build && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --outfile=dist/server.cjs",
    "start": "node dist/server.cjs",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.1.14",
    "@vitejs/plugin-react": "^5.0.4",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^6.2.3"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/node": "^22.14.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.1.14",
    "tsx": "^4.21.0",
    "typescript": "~5.8.2"
  }
}
```

### Step 1.2: Environment & Config Files
- **`.env.example`**:
  ```env
  PORT=3000
  NODE_ENV=development
  GEMINI_API_KEY=
  ```
- **`tsconfig.json`**: Standard strict TypeScript (`"target": "ES2022"`, `"moduleResolution": "bundler"`, `"jsx": "react-jsx"`, `"noEmit": true`).
- **`vite.config.ts`**: Enable `@vitejs/plugin-react` and `@tailwindcss/vite`.

---

## 📐 Phase 2: Minimal Domain Types & Dixon-Coles Math

### Step 2.1: Streamlined Types (`src/types.ts`)
Replace the 420-line `types.ts` with ~75 lines covering only what the Light app displays:

```ts
export type LeagueId =
  | 'epl' | 'laliga' | 'bundesliga' | 'seriea'
  | 'ligue1' | 'eredivisie' | 'ligaportugal';

export interface TeamInfo {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  attackRating: number;  // e.g. 0.75 – 1.45 relative to league avg
  defenseRating: number; // e.g. 0.70 – 1.40 (lower = stronger defense)
}

export interface MatchPrediction {
  homeXg: number;
  awayXg: number;
  homeWinProb: number;   // 0–100
  drawProb: number;      // 0–100
  awayWinProb: number;   // 0–100
  over25Prob: number;    // 0–100
  bttsProb: number;      // 0–100
  topPick: { label: string; prob: number; fairOdds: number };
  topScores: { score: string; prob: number }[];
}

export interface VerifiedFixture {
  id: string;
  leagueId: LeagueId;
  leagueName: string;
  kickoffDate: string;   // YYYY-MM-DD
  kickoffTime: string;   // HH:MM UTC
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  homeTeam: TeamInfo;
  awayTeam: TeamInfo;
  prediction: MatchPrediction;
  verification: {
    isVerified: true;
    source: 'Official ESPN Scoreboard API';
    sourceEventId: string;
    sourceUrl: string;
  };
}

export interface LightMatchReport {
  fixtureId: string;
  source: 'gemini' | 'statistical-fallback';
  summary: string;
  keyDrivers: string[];
  upsetRisk: 'Low' | 'Moderate' | 'High';
}
```

### Step 2.2: Exact Dixon-Coles Engine (`src/lib/poissonModel.ts`)
Instead of running 10,000 Monte Carlo iterations per match, compute exact probabilities directly by summing the $7 \times 7$ (0–6 goals) normalized Dixon-Coles matrix:

1. **Expected Goals**:
   - $\lambda = \text{clamp}(\text{home.attackRating} \times \text{away.defenseRating} \times 1.18, 0.35, 3.6)$
   - $\mu = \text{clamp}(\text{away.attackRating} \times \text{home.defenseRating} \times 0.95, 0.30, 3.2)$
2. **Dixon-Coles $\tau(x, y, \lambda, \mu, \rho)$** with $\rho = -0.11$ for $(0,0), (1,0), (0,1), (1,1)$ and $1$ otherwise.
3. **Matrix Pass ($x=0..6, y=0..6$)**:
   - Compute $P(x,y) = \tau(x,y) \cdot \text{poisson}(x,\lambda) \cdot \text{poisson}(y,\mu)$, normalize so $\sum P(x,y) = 1$.
   - Accumulate:
     - `homeWinProb` ($x > y$), `drawProb` ($x === y$), `awayWinProb` ($x < y$)
     - `over25Prob` ($x + y \ge 3$), `bttsProb` ($x \ge 1 \land y \ge 1$)
     - Sort cells descending to extract `topScores` (top 5 exact scorelines).
   - Pick the highest-probability safe market among `1`, `X`, `2`, `1X`, `2X`, `Over 1.5`, `Over 2.5` as `topPick`.

---

## 🌐 Phase 3: Verified ESPN Feed & Compact Server

### Step 3.1: Verified Fixture Fetcher (`src/lib/espnFeed.ts`)
Keep the **Strict Verified-Only** rule with zero hardcoded mock fixtures:
1. Map the 7 leagues to ESPN scoreboard endpoints:
   - `https://site.api.espn.com/apis/site/v2/sports/soccer/{espnCode}/scoreboard?dates={YYYYMMDD}-{YYYYMMDD}`
   - Codes: `eng.1`, `esp.1`, `ger.1`, `ita.1`, `fra.1`, `ned.1`, `por.1`.
2. Query a 21-day window starting from today (or current Monday).
3. Validate every event strictly:
   - Must have `id`, valid `date`, non-empty `home` and `away` teams.
   - Look up team `attackRating` / `defenseRating` in `src/data/teamRatings.ts` (if an newly promoted club isn't listed, default cleanly to `{ attackRating: 1.0, defenseRating: 1.0 }` while still preserving its real ESPN name and logo).
4. Compute `prediction = computeDixonColes(homeTeam, awayTeam)` for each verified match.
5. If ESPN fails or returns 0 fixtures, return an empty array and flag `dataUnavailable = true` (never fabricate fixtures).

### Step 3.2: Lean Express Backend (`server.ts`, ~160 lines)
Expose only **4 endpoints** plus Vite/static serving:

1. `GET /api/health`
   - Returns `{ status: 'ok', cachedFixtures, geminiEnabled: !!process.env.GEMINI_API_KEY }`.
2. `GET /api/fixtures?leagueId=all&days=7`
   - Filters in-memory verified cache by `leagueId` and date window (`today` through `today + days`), sorted chronologically.
   - Includes `{ fixtures, dataUnavailable, lastSyncedAt, leagues }`.
3. `POST /api/fixtures/sync`
   - Triggers a fresh ESPN fetch across the 7 leagues and refreshes the in-memory cache (rate-limit to once per 60s to avoid spamming ESPN).
4. `POST /api/analyze/:id`
   - **Strict Verification Gate**: Look up `:id` in the verified cache; return `404 FIXTURE_NOT_VERIFIED` if absent.
   - Check in-memory `reportCache[id]`.
   - If `GEMINI_API_KEY` is set, call `gemini-2.5-flash` (or `gemini-3.6-flash`) with `responseMimeType: 'application/json'` for a concise 3-field JSON report (`summary`, `keyDrivers`, `upsetRisk`).
   - Otherwise (or on API error), generate a crisp deterministic summary from the Dixon-Coles metrics.

---

## 🎨 Phase 4: Fast, Clean Single-Page Frontend

### Step 4.1: `src/App.tsx` (State & Layout)
Keep state ultra-simple with no external state libraries:
- State: `fixtures`, `selectedLeague` (`'all' | LeagueId`), `windowDays` (`7 | 14 | 21`), `selectedFixture` (for modal), `loading`, `dataUnavailable`, `darkMode`.
- **Top Bar**:
  - Brand title (`FootyMetrics Lite`) + green `Verified Only` badge.
  - Time window pills (`Next 7 Days`, `Next 14 Days`, `Next 21 Days`).
  - Refresh button (`POST /api/fixtures/sync`) + Dark/Light toggle.
- **League Filter Bar**:
  - Horizontal scrollable pills: `All Leagues`, `Premier League`, `La Liga`, `Bundesliga`, `Serie A`, `Ligue 1`, `Eredivisie`, `Liga Portugal`.
- **Main Content**:
  - **Empty / Unavailable State**: If `dataUnavailable`, show clear banner explaining no verified matches are fabricated and offer a **Retry Sync** button.
  - **Responsive Grid**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4` of `<FixtureCard />`.

### Step 4.2: `src/components/FixtureCard.tsx`
Each card displays:
- League badge + verified shield icon (with ESPN source link) + kickoff date/time.
- Home vs. Away club logos & names + projected xG (`1.84 - 0.96`).
- 3-segment horizontal probability bar (`Home %` | `Draw %` | `Away %`).
- Highlighted **Top Model Pick** badge (e.g., `1X • 81% • Fair 1.23`) + `Over 2.5` & `BTTS` percentages.
- Clicking the card opens `<MatchModal />`.

### Step 4.3: `src/components/MatchModal.tsx`
On open, calls `POST /api/analyze/:id` and renders:
- Full 1X2, Over 2.5, and BTTS breakdown.
- **Top 5 Most Likely Exact Scorelines** (e.g., `2-1 (11.4%)`, `1-1 (10.8%)`, `2-0 (9.7%)`) directly from the Dixon-Coles matrix.
- **AI / Statistical Tactical Brief** (`summary`, 3 `keyDrivers`, `upsetRisk` badge).
- Link to the official ESPN match page (`verification.sourceUrl`).

---

## 🐳 Phase 5: Local Verification & Docker Packaging

### Step 5.1: Minimal `Dockerfile`
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY package*.json ./
RUN npm install --omit=dev --ignore-scripts
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.cjs"]
```

### Step 5.2: Step-by-Step Build & Verification Order
Build and test incrementally in 5 checkpoints:
1. **Scaffold & Types**: Create `package.json`, `tsconfig.json`, `vite.config.ts`, `src/types.ts` -> run `npm run lint`.
2. **Math Unit Check**: Implement `src/lib/poissonModel.ts` -> verify probabilities sum to ~100% and `tau` adjusts `0-0` / `1-1`.
3. **ESPN Feed Check**: Implement `src/lib/espnFeed.ts` and `server.ts` -> run `npm run dev` and test `curl http://localhost:3000/api/fixtures`.
4. **UI Integration**: Build `App.tsx`, `FixtureCard.tsx`, `MatchModal.tsx` -> verify league filtering, dark mode, modal analysis, and `404 FIXTURE_NOT_VERIFIED` on fake IDs.
5. **Production & Docker Build**: Run `npm run lint && npm run build`, then `docker build -t footymetrics-lite . && docker run -p 3000:3000 footymetrics-lite`.

---

## ✅ Summary of What You Gain
- **~10 source files** instead of 30+.
- **Zero heavyweight chart/animation libraries** (`recharts` and `motion` removed).
- **Sub-millisecond deterministic predictions** using exact Dixon-Coles matrix math.
- **Same strict trust model**: 100% real ESPN-verified fixtures with zero AI fabrication.
