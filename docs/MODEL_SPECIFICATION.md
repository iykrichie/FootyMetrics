# 📊 Model Specification (v2.0.0): Time-Weighted Dixon-Coles MLE & Calibrated Market Edge Engine

This document specifies the mathematical model, walk-forward calibration pipeline, proper scoring rules, and live sportsbook edge framework powering **FootyMetrics v2.0.0 (`dc-mle-v2`)** across the **Top 7 European football leagues** (Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Eredivisie, and Liga Portugal).

---

## 🗺️ Verified Inference & Walk-Forward Calibration Pipeline

Predictions are strictly decoupled from fixture discovery. Both parameter estimation and live inference operate exclusively on independently verified ESPN match records keyed by canonical numeric ESPN club identifiers (`espn:<id>`).

```mermaid
flowchart LR
    Store["180-Day Verified ESPN Store<br/>(1,043 Completed Matches)"] --> Fit["Warm-Started Weekly MLE<br/>φ(t) = exp(−ξt) + Adaptive L2 λ"]
    Fit --> Params["Per-League Parameters<br/>α_i, β_i, Home γ, Low-Score ρ"]
    Params --> Matrix["8×8 Bivariate Dixon-Coles Matrix<br/>+ O(1) Factorial LUT (0!–12!)"]
    Matrix --> Temp["Zero-Leakage Walk-Forward<br/>Temperature Scaling (T = 1.10)"]
    Temp --> Markets["Calibrated 1X2, O/U 1.5/2.5/3.5,<br/>BTTS, Double Chance & Fair Odds"]
    Odds["Live ESPN DraftKings Odds<br/>(Multiplicative De-Vigging)"] --> EV["+5.0% EV Buffer &<br/>Quarter-Kelly (0.25×, Cap 3.0%)"]
    Markets --> EV
```

---

## 🧮 1. Time-Weighted Dixon-Coles Maximum Likelihood Estimation (`dc-mle-v2`)

Football scorelines $(x_m, y_m)$ for match $m$ between Home Team $H$ and Away Team $A$ are modeled as a **bivariate Poisson distribution with Dixon-Coles (1997) low-score correlation**:

$$\lambda_m = \exp(\mu_0 + \alpha_H - \beta_A + \gamma), \qquad \mu_m = \exp(\mu_0 + \alpha_A - \beta_H)$$

where:
- $\mu_0$: League baseline log-scoring rate (initialized from observed league goal average)
- $\alpha_i$: Team $i$ log-scale offensive attack parameter (higher = stronger attack)
- $\beta_i$: Team $i$ log-scale defensive solidity parameter (higher = fewer goals conceded)
- $\gamma$: League-specific log home advantage multiplier ($e^\gamma$)
- $\rho$: League-specific low-score dependence parameter for $(0,0), (1,0), (0,1), (1,1)$

### Dixon-Coles Correlation Factor ($\tau_\rho$)

$$P(X=x, Y=y) = \tau_{\rho}(x, y) \cdot \frac{\lambda^x e^{-\lambda}}{x!} \cdot \frac{\mu^y e^{-\mu}}{y!}$$

$$\tau_{\rho}(x, y) = \begin{cases}
1 - \lambda \mu \rho & \text{for } x=0, y=0 \\
1 + \mu \rho & \text{for } x=1, y=0 \\
1 + \lambda \rho & \text{for } x=0, y=1 \\
1 - \rho & \text{for } x=1, y=1 \\
1 & \text{otherwise}
\end{cases}$$

### Exponential Time Decay & Sample-Adaptive L2 Shrinkage

Each completed match $m$ played $\Delta t_m$ days prior to the reference cutoff receives exponential weight:

$$w_m = \phi(\Delta t_m) = e^{-\xi \Delta t_m}, \qquad \xi = \frac{\ln 2}{\text{halfLifeDays}}$$

To prevent small-sample overfitting in leagues with fewer played fixtures (e.g. winter-break schedules or newly promoted clubs), the solver maximizes the L2-penalized weighted log-likelihood:

$$\mathcal{L}(\alpha, \beta, \gamma, \rho) = \sum_{m} w_m \Big[\log \tau_\rho(x_m, y_m) + x_m \log \lambda_m - \lambda_m + y_m \log \mu_m - \mu_m\Big] - \frac{\lambda_{\text{eff}}}{2}\sum_i (\alpha_i^2 + \beta_i^2)$$

with zero-sum identifiability constraints $\sum_i \alpha_i = 0$, $\sum_i \beta_i = 0$, and sample-adaptive ridge scaling:

$$\lambda_{\text{eff}} = \lambda_{\text{base}} \cdot \text{clamp}\!\left(\sqrt{\frac{160}{\max(25, N_{\text{league}})}},\; 0.85,\; 1.65\right)$$

**Hyperparameter Selection (Strictly Out-of-Sample):**
- Candidate ridge grid: $\lambda_{\text{base}} \in \{2.2, 3.4, 5.0\}$ (auto-tuned to **`5.0`**, yielding league $\lambda_{\text{eff}} \in [5.12, 5.98]$)
- Candidate half-life grid: $\{90, 150, 210, 300, 450\}$ days (auto-tuned to **`300d`**, $\xi = 0.00231/\text{day}$)
- Optimizer: Warm-started weekly gradient ascent (`lr = 0.045`, `maxIter = 85` warm / `0.08`, `150` cold) with canonical team keys `espn:<numericId>`.

---

## 🌡️ 2. Zero-Leakage Walk-Forward Temperature Scaling ($T$)

Raw Poisson-based football models systematically exhibit mild tail overconfidence on heavy favorites (`75–100%` predicted probability bins). To calibrate 1X2 probabilities without contaminating out-of-sample evaluation, FootyMetrics applies post-hoc **Temperature Scaling**:

$$p_k^{\text{cal}} = \frac{\exp(\log p_k / T)}{\sum_{j \in \{1,X,2\}} \exp(\log p_j / T)}$$

During walk-forward evaluation, each week's temperature $T_w \in [0.85, 1.55]$ is optimized via log-loss minimization strictly on **previously evaluated out-of-sample matchweeks** ($< w$), guaranteeing zero future leakage. Production inference applies the final calibrated temperature (**`T = 1.10`**).

---

## 📐 3. Proper Scoring Rules & Verified v2.0.0 Benchmark

In **Model Lab (`/api/model/lab`)**, every completed match after the initial warm-up window is scored strictly out-of-sample (trained only on matches finished before Monday `00:00 UTC` of the evaluation week):

1. **Ranked Probability Score (RPS, lower is better)** — ordinal 1X2 proper scoring rule:
   $$\text{RPS} = \frac{1}{2}\left[(p_1 - y_1)^2 + ((p_1 + p_X) - (y_1 + y_X))^2\right]$$
2. **Multi-Class Log-Loss (lower is better)**:
   $$\text{LogLoss} = -\log\big(\max(\epsilon, p_{\text{actual}})\big)$$
3. **3-Way Brier Score (0–2 scale, lower is better)**:
   $$\text{Brier} = (p_1 - y_1)^2 + (p_X - y_X)^2 + (p_2 - y_2)^2$$
4. **Expected Calibration Error (ECE, %, lower is better)**: Weighted mean absolute gap between predicted probabilities and observed outcome frequencies across 8 calibration bins.

### Verified Out-of-Sample Results (`751` Held-Out ESPN Matches · Top 7 Leagues)

| Model | RPS ↓ | Log-Loss ↓ | 3-Way Brier ↓ | ECE ↓ | Goal MAE ↓ | 1X2 Accuracy ↑ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Adaptive Dixon-Coles MLE (`dc-mle-v2`, v2.0.0)** | **0.2126** | **1.0066** | **0.5998** | **1.65%** | **1.44** | **51.9%** |
| Initial Uncalibrated MLE (`v2.0-rc`, `λ=1.65, T=1.0`) | 0.2168 | 1.0263 | 0.6084 | 3.77% | 1.50 | 52.1% |
| Legacy Static Baseline (`static-v1`, v1.0.0) | 0.2202 | 1.0276 | 0.6146 | 2.75% | 1.53 | 50.1% |
| Expanding League Base Rate (`naive-v0`) | 0.2367 | 1.0748 | 0.6509 | 0.79% | 1.44 | 42.6% |

- **vs. Legacy `static-v1`**: `-0.0076` RPS, `-0.0210` Log-Loss, `-0.0148` Brier, `-1.10 pts` ECE, `-0.09` Goal MAE, `+1.8 pts` 1X2 Accuracy.
- **Calibration Impact**: Post-hoc temperature scaling + adaptive L2 shrinkage reduced ECE by **56%** (`3.77%` → `1.65%`) and flipped Premier League from trailing `static-v1` to beating it (`0.2164` vs. `0.2194`).

---

## 💹 4. Live Sportsbook Odds, De-Vigging, EV & Quarter-Kelly Sizing

When ESPN Scoreboard feeds include live independent sportsbook pricing (e.g., **DraftKings** 1X2 moneyline and Over/Under 2.5 totals):

1. **American-to-Decimal Conversion**:
   - Positive American odds $A \ge +100$: $O = 1 + A/100$
   - Negative American odds $A \le -100$: $O = 1 + 100/|A|$
   - `EVEN` / `PK`: $O = 2.00$
2. **Multiplicative De-Vigging**:
   $$S = \sum_k \frac{1}{O_k}, \qquad \text{Overround} = (S - 1) \times 100\%, \qquad p_k^{\text{mkt}} = \frac{1 / O_k}{S}$$
3. **Buffered Expected Value (EV)**:
   $$\text{EV}_k = p_k^{\text{model}} \cdot O_k - 1$$
   Only markets clearing a conservative **`EV >= +5.0%`** buffer are surfaced as value opportunities, protecting against residual model estimation error.
4. **Fractional Quarter-Kelly Stake Sizing**:
   $$f_k^* = \text{clamp}\!\left(0.25 \cdot \frac{\text{EV}_k}{O_k - 1},\; 0.001,\; 0.030\right)$$
   Hard-capped at **`3.0%`** of bankroll per opportunity. When real sportsbook odds are absent (e.g., winter-break leagues or settled games), no odds or EV signals are fabricated.

---

> 📘 See **[ARCHITECTURE.md](./ARCHITECTURE.md)** for full ingestion, caching, and API design, and **[CHANGELOG.md](../CHANGELOG.md)** for the full `v2.0.0` release log.
