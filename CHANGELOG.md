<!--
  FootyMetrics — Verified Football Analytics & Probabilistic Predictions
  Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
  Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
  SPDX-License-Identifier: Apache-2.0
  Original Repository: https://github.com/iykrichie/FootyMetrics
-->

# Changelog

All notable changes to **FootyMetrics** are documented in this file.
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [2.0.0] — 2026-12-29

Major Phase 2 quantitative modeling release: upgrades FootyMetrics from static baseline heuristics (`static-v1`) to a self-calibrating, time-weighted Dixon-Coles Maximum Likelihood Estimation engine (`dc-mle-v2`) with zero-leakage walk-forward proper scoring rules, live DraftKings sportsbook odds & positive-EV / Quarter-Kelly scanning, hardened Owner Admin authentication, and unlocked AI Match Intelligence.

### Added
- **Time-Weighted Dixon-Coles MLE Engine (`src/services/dixonColesMle.ts`, `dc-mle-v2`)**:
  - Fits per-league team attack ($\alpha_i$), defense ($\beta_i$), home advantage ($\gamma$), and low-score correlation ($\rho$) via exponentially time-decayed penalized maximum likelihood ($\phi(t) = e^{-\xi t}$).
  - Warm-started weekly optimizer with pre-bucketed evaluation weeks for fast walk-forward refits (`~1.2s` full multi-config grid search across 1,043 matches).
  - Expanded out-of-sample half-life grid search (`90, 150, 210, 300, 450` days; auto-selects `300d`) and adaptive per-league L2 ridge shrinkage (`[2.2, 3.4, 5.0]`; auto-selects base `λ = 5.0`, scaled `5.12–5.98` by league sample size).
  - Strict zero-leakage walk-forward post-hoc **Temperature Scaling ($T$)** calibrated exclusively on prior out-of-sample matchweeks (production `T = 1.10`), cutting tail overconfidence and reducing ECE by **56%** (`3.77%` → `1.65%`).
  - Canonical numeric ESPN team identifiers (`espn:<id>`) across training and inference to prevent team-name drift or mismatches.
- **180-Day Verified Completed-Match Store & Strict Walk-Forward Model Lab (`/api/model/lab`, `/api/model/retrain`)**:
  - Expanded verified ESPN completed-match store from 90 days to **180 days** (`1,043` completed Top 7 league matches, `751` strictly out-of-sample evaluated after warm-up exclusion) while keeping the public Prediction History ledger cleanly scoped to the rolling 90-day window.
  - Computes live textbook **Proper Scoring Rules**: Ranked Probability Score (`RPS`), Multi-Class `Log-Loss`, 3-Way `Brier Score`, Expected Calibration Error (`ECE`), 1X2 Accuracy, and Total Goals `MAE`, benchmarked side-by-side against `static-v1` and expanding `naive-v0`.
  - Rebuilt `MLModelLab.tsx` with 5 analytical views: **Calibration & Decay**, **Market Edge (EV)**, **League Breakdown**, **Team Ratings**, and **Snapshot Audit**, plus interactive manual/auto half-life refitting (`21–540` days).
  - Added immutable **Pre-Match Snapshot Registry** keyed by `${modelVersion}:${fixtureId}` so pre-kickoff forecasts and live sportsbook edge snapshots are never retroactively overwritten when models upgrade.
- **Live ESPN DraftKings Odds Ingestion & Market Edge Scanner**:
  - Parses real American odds (`+360`, `-120`, `EVEN`) directly from ESPN Scoreboard competition payloads (`1X2` moneyline and `Over/Under 2.5`) with zero extra HTTP requests and zero fabricated odds.
  - Applies multiplicative de-vigging to derive market-implied probabilities and bookmaker overround %.
  - Computes honest Expected Value ($\text{EV} = p_{\text{model}} \cdot O_{\text{market}} - 1$) with a conservative **`+5.0% EV`** filter and **Quarter-Kelly (`0.25×`, hard-capped at `3.0%` bankroll)** sizing.
  - Surfaced live odds vs. calibrated model comparisons in both **Model Lab → Market Edge (EV)** and each fixture's **Match Analysis Modal → Markets & Picks** tab.
- **Hardened Owner Admin Authentication (`/api/admin/auth/*`)**:
  - Added server-side `scrypt` password hashing with per-credential random salt, timing-safe comparison, rate limiting, and 8-hour Bearer token sessions (`requireAdminAuth`).
  - Supports first-run custom owner password setup, login, live password change, logout, and persistent `OWNER_ADMIN_PASSWORD` environment variable override (documented in `.env.example`).

- **Weekly Predictions CSV Export (`src/components/fixtures/MatchPredictionsSummary.tsx`)**:
  - Added an **Export CSV** button to the weekly fixtures controls bar exporting the currently shown Monday–Sunday predicted slate (32 columns: league, kickoff details, teams, venue, 1X2 / double-chance / BTTS / O/U probabilities, expected goals, top model pick, fair odds, risk tier, live DraftKings odds, best `+EV` / Quarter-Kelly edge, model version, and ESPN Event ID).
  - Respects active league, day, confidence, and search filters; encodes with a UTF-8 BOM for clean Excel compatibility, applies RFC 4180 quoting and spreadsheet formula neutralization, and displays brief `Exported` confirmation feedback.

### Changed
- **ESPN Feed Resilience (`src/services/verifiedFixtureService.ts`)**:
  - Added dual-host failover (`site.web.api.espn.com` → `site.api.espn.com`) with standard `Accept`/`User-Agent` headers and a tuned 10-worker concurrency pool to prevent Akamai `403` throttling during 180-day syncs.
- **Unlocked AI Match Intelligence & Streamlined Navigation**:
  - Removed the VIP membership gate and `UserAuthModal` so AI Match Intel and deep tactical reports are unlocked for all users.
  - Moved **Model Lab** to the Footer for cleaner primary workspace navigation and removed redundant Local Setup / Architecture links from the web footer (retaining complete documentation in `/docs`).
- **Model Version Tracking**:
  - Tagged prediction history records with `modelVersion` and enriched `MatchMetrics.modelMeta` with `temperatureScale`, `leagueRidgeLambda`, and fitted $(\alpha, \beta, \gamma, \rho)$ parameters.
- **Docker Compose Cleanup (`docker-compose.yml`, `.gitignore`)**:
  - Removed the deprecated `version: '3.8'` Compose field, added `OWNER_ADMIN_PASSWORD` pass-through, and added `dev-dist/` to `.gitignore`.

### Removed
- Defunct schedule helper `src/data/fixturesSchedule.ts` and dead `getFixtures()` / unused imports from `src/data/mockDatabase.ts` (all fixtures come strictly from the verified ESPN feed).
- Unused 357 KB icon asset `src/assets/images/footymetrics_app_icon_1798449952373.jpg` and generated Vite PWA dev cache directory `dev-dist/`.
- All hardcoded/default admin passwords (`admin123`), demo login bypasses, and any UI display of default credentials.
- VIP membership gating UI and subscription lock prompts.

### Verified Out-of-Sample Benchmark (`v2.0.0` vs. `v1.0.0` Static Baseline, 751 Held-Out ESPN Matches)
- **RPS (lower is better):** `0.2126` (`dc-mle-v2`) vs. `0.2202` (`static-v1`) vs. `0.2367` (`naive-v0`) — **`-0.0076`** improvement
- **Log-Loss (lower is better):** `1.0066` vs. `1.0276` (`static-v1`) — **`-0.0210`** improvement
- **3-Way Brier Score (lower is better):** `0.5998` vs. `0.6146` (`static-v1`) — **`-0.0148`** improvement
- **Calibration Error / ECE (lower is better):** `1.65%` vs. `2.75%` (`static-v1`) — **`-1.10 pts`** improvement (**56% reduction** from uncalibrated MLE `3.77%`)
- **Total Goals MAE (lower is better):** `1.44` vs. `1.53` (`static-v1`) — **`-0.09`** goals/match improvement
- **1X2 Winner Accuracy (higher is better):** `51.9%` vs. `50.1%` (`static-v1`) vs. `42.6%` (`naive-v0`) — **`+1.8 pts`** improvement

---

## [1.0.0] — 2026-12-12

Initial public release of **FootyMetrics**.

### Added
- Strict ESPN-verified Monday–Sunday UTC matchweek fixture pipeline across the Top 7 European leagues (Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Eredivisie, Liga Portugal) with zero fabricated fixtures.
- Legacy static Dixon-Coles (`static-v1`) $7 \times 7$ bivariate Poisson engine with $O(1)$ factorial lookup table and multi-market marginalization (`1X2`, Double Chance, Over/Under `1.5/2.5/3.5`, BTTS).
- Live rolling 90-day completed ESPN match history ledger with deterministic grading, immutable past-day caching, and CSV export.
- Verified-ID AI Firewall (`POST /api/analyze/:id`) backed by `@google/genai` (Gemini Flash) with report caching and deterministic statistical fallback.
- Native `node:zlib` Brotli/Gzip API compression, `stale-while-revalidate` HTTP caching, React 19 + Vite 6 code-split SPA, multi-stage Docker container, and Apache-2.0 / `NOTICE` / `CITATION.cff` open-source governance.
