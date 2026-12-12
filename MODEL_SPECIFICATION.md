# 📊 Model Specification: Dixon-Coles & Monte Carlo Probability Engine

This document provides the mathematical model specification and inference pipeline for **FootyMetrics** across the **Top 7 European football leagues** (Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Eredivisie, and Liga Portugal).

---

## 🗺️ Verified Inference Pipeline Flow

Predictions are strictly separated from fixture discovery. The math engine only evaluates fixtures that have already passed independent ESPN verification.

```mermaid
flowchart LR
    Verified["Verified ESPN Fixture<br/>(Event ID, Teams, Kickoff, Status)"] --> TeamMap["O(1) Indexed Team Lookup<br/>(Attack α, Defense β, Form, H2H)"]
    TeamMap --> Lambda["Compute Expected Goals<br/>λ (Home xG) & μ (Away xG)"]
    Lambda --> Matrix["7×7 Bivariate Poisson Matrix<br/>+ O(1) Factorial LUT (0!–12!)"]
    Matrix --> DC["Dixon-Coles τ(x,y,ρ)<br/>Low-Score Correlation Adjustment"]
    DC --> Markets["Derive 1X2, O/U 2.5, BTTS,<br/>Double Chance & Top Scorelines"]
    Markets --> MonteCarlo["Monte Carlo Stability<br/>& Fair Odds / Value Edge Check"]
```

---

## 🧮 Mathematical Model Overview

Football match scorelines are modeled using a **bivariate Poisson distribution** with the **Dixon-Coles adjustment** to account for low-scoring interdependence (`0-0`, `1-0`, `0-1`, `1-1` scores).

Given Home Team $H$ and Away Team $A$:

1. **Expected Home Goals ($\lambda$)**:
   $$\lambda = \alpha_H \times \beta_A \times \gamma$$
   - $\alpha_H$: Home Attack Strength (rolling xG baseline + recent form & H2H adjustments)
   - $\beta_A$: Away Defense Weakness (conceded goals/xGA multiplier)
   - $\gamma$: Home Pitch Advantage factor ($\approx 1.22$)

2. **Expected Away Goals ($\mu$)**:
   $$\mu = \alpha_A \times \beta_H$$
   - $\alpha_A$: Away Attack Strength
   - $\beta_H$: Home Defense Weakness

---

## 🎯 Dixon-Coles Low-Goal Adjustment ($\tau$)

Standard independent Poisson models under-predict low-scoring outcomes (`0-0` and `1-1` draws) and over-predict `1-0` or `0-1` scores. Dixon & Coles (1997) introduced a correction factor $\tau_{\rho}(x, y)$:

$$P(X=x, Y=y) = \tau_{\rho}(x, y) \times \frac{\lambda^x e^{-\lambda}}{x!} \times \frac{\mu^y e^{-\mu}}{y!}$$

Where $\tau_{\rho}(x, y)$ is defined as:

$$\tau_{\rho}(x, y) = \begin{cases}
1 - \lambda \mu \rho & \text{for } x=0, y=0 \\
1 + \lambda \rho & \text{for } x=0, y=1 \\
1 + \mu \rho & \text{for } x=1, y=0 \\
1 - \rho & \text{for } x=1, y=1 \\
1 & \text{otherwise}
\end{cases}$$

Parameter $\rho \approx -0.11$ is fitted via historical backtesting across Top 7 European league telemetry.

### ⚡ Runtime Optimization: O(1) Factorial Lookup Table
To keep batch inference across 70+ weekly fixtures sub-millisecond, `src/services/analyticsEngine.ts` uses a precomputed factorial lookup table (`FACTORIAL_LUT` for $0!$ through $12!$) instead of iterative factorial computation inside the nested $7 \times 7$ score matrix loop.

---

## 🎲 Probability Derivation & Market Outputs

From the normalized Dixon-Coles joint scoreline distribution $P(X=x, Y=y)$:

1. **Outcome Probabilities**:
   - **Home Win ($P_{1}$)**: $\sum_{x > y} P(x, y)$
   - **Draw ($P_{X}$)**: $\sum_{x = y} P(x, y)$
   - **Away Win ($P_{2}$)**: $\sum_{x < y} P(x, y)$
2. **Derivative Markets**:
   - **Double Chance 1X**: $P_1 + P_X$
   - **Double Chance 2X**: $P_2 + P_X$
   - **Both Teams To Score (GG)**: $\sum_{x \ge 1, y \ge 1} P(x, y)$
   - **Over 2.5 Total Goals**: $\sum_{x + y \ge 3} P(x, y)$
   - **Fair Decimal Odds**: $1 / P_{\text{market}}$

---

## ⚖️ Feature Weights Matrix (Ensemble Calibration)

The model enriches expected-goal parameters using domain feature weights:

| Feature Name | Weight % | Impact Description |
|---|---|---|
| Rolling 6-Month xG Trend | 28% | Attack creation rate over recent matches |
| Opponent Conceded xGA Baseline | 22% | Defensive quality & shot-box prevention |
| Injury & Absence Penalty Index | 18% | Missing key scorers/defenders penalty |
| Rest Days & Schedule Density | 14% | Days between fixtures & fatigue penalty |
| H2H Historical Index | 10% | Direct head-to-head match outcomes |
| Pitch & Weather Factor | 8% | Rain, pitch quality, and environmental impact |

> 📘 See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for full end-to-end data ingestion, caching, and AI gating flow diagrams.
