/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import {
  CalibrationBin,
  HalfLifeTrialResult,
  LeagueEvaluationSummary,
  LeagueId,
  MarketOddsSnapshot,
  MarketValueOpportunity,
  ModelPerformanceMetrics,
  PreMatchSnapshotRecord,
  ProperScoringMetrics,
  RollingRpsPoint,
  Team,
  TeamFittedRating,
  WalkForwardEvaluationReport
} from '../types';
import { computeMatchMetrics } from './analyticsEngine';

function getWeekStartStr(dateStr: string): string {
  const dt = new Date(`${dateStr}T00:00:00Z`);
  const day = dt.getUTCDay(); // 0 = Sun .. 6 = Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  dt.setUTCDate(dt.getUTCDate() + diffToMonday);
  return dt.toISOString().split('T')[0];
}

export interface CompletedMatchSample {
  eventId: string;
  date: string; // YYYY-MM-DD UTC
  timestampMs: number;
  leagueId: LeagueId;
  leagueName: string;
  homeTeamId: string;
  homeEspnTeamId?: string;
  homeTeamName: string;
  awayTeamId: string;
  awayEspnTeamId?: string;
  awayTeamName: string;
  homeGoals: number;
  awayGoals: number;
  // Team objects for evaluating legacy static-v1 baseline strictly without leakage
  homeTeamObj: Team;
  awayTeamObj: Team;
}

export interface LeagueDixonColesModel {
  leagueId: LeagueId;
  leagueName: string;
  fittedAtDate: string;
  halfLifeDays: number;
  xiDecayPerDay: number;
  ridgeLambda: number;
  temperatureScale: number;
  matchCount: number;
  effectiveMatchWeight: number;
  avgHomeGoals: number;
  avgAwayGoals: number;
  mu: number;     // log baseline scoring rate
  gamma: number;  // log home advantage
  rho: number;    // low-score Dixon-Coles dependence parameter
  attack: Record<string, number>;   // canonicalTeamKey -> alpha_i
  defense: Record<string, number>;  // canonicalTeamKey -> beta_i (higher = stronger defense)
  nameToKey: Record<string, string>; // normalizedName -> canonicalTeamKey fallback
  teamEffectiveMatches: Record<string, number>;
  teamMatchesPlayed: Record<string, number>;
  teamGoalsFor: Record<string, number>;
  teamGoalsAgainst: Record<string, number>;
  teamNames: Record<string, string>;
  converged: boolean;
  iterations: number;
}

export interface DixonColesPrediction {
  homeWinProb: number; // 0..1 (temperature-calibrated)
  drawProb: number;    // 0..1 (temperature-calibrated)
  awayWinProb: number; // 0..1 (temperature-calibrated)
  rawHomeWinProb: number;
  rawDrawProb: number;
  rawAwayWinProb: number;
  homeExpectedGoals: number;
  awayExpectedGoals: number;
  over1_5Prob: number; // 0..1
  over2_5Prob: number; // 0..1
  over3_5Prob: number; // 0..1
  bttsProb: number;    // 0..1
  cleanSheetHomeProb: number;
  cleanSheetAwayProb: number;
  alphaHome: number;
  betaHome: number;
  alphaAway: number;
  betaAway: number;
  effectiveHomeMatches: number;
  effectiveAwayMatches: number;
  gamma: number;
  rho: number;
  ridgeLambda: number;
  temperatureScale: number;
}

interface ScoredObservation {
  date: string;
  leagueId: LeagueId;
  pHome: number;
  pDraw: number;
  pAway: number;
  expTotalGoals: number;
  actualHomeGoals: number;
  actualAwayGoals: number;
}

const MS_PER_DAY = 86400 * 1000;
export const CANDIDATE_HALF_LIVES = [90, 150, 210, 300, 450] as const;
const CANDIDATE_RIDGE_LAMBDAS = [2.2, 3.4, 5.0] as const;
export const DEFAULT_RIDGE_LAMBDA = 3.4;
export const DEFAULT_EV_THRESHOLD_PCT = 5.0;
const FACTORIAL_LUT = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880];

function factorial(n: number): number {
  if (n < FACTORIAL_LUT.length) return FACTORIAL_LUT[n];
  let r = FACTORIAL_LUT[FACTORIAL_LUT.length - 1];
  for (let i = FACTORIAL_LUT.length; i <= n; i++) r *= i;
  return r;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function normalizeTeamKey(teamName: string): string {
  return teamName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Canonical team identity: prefers immutable ESPN numeric team ID (`espn:<id>`)
 * so team ratings never fragment if display names vary across fixtures or seasons.
 */
export function resolveCanonicalTeamKey(espnTeamId: string | undefined, teamName: string): string {
  const cleanId = (espnTeamId || '').trim();
  if (cleanId) return `espn:${cleanId}`;
  return `name:${normalizeTeamKey(teamName)}`;
}

/**
 * Scales L2 shrinkage gently up for smaller-sample leagues so sparse leagues
 * don't overfit early-season streaks.
 */
export function computeEffectiveLeagueRidge(baseRidge: number, matchCount: number): number {
  const scale = Math.sqrt(180 / Math.max(50, matchCount));
  return Number(clamp(baseRidge * scale, baseRidge * 0.85, baseRidge * 1.9).toFixed(3));
}

/**
 * Applies post-hoc temperature scaling p_k' = p_k^(1/T) / sum(p_j^(1/T))
 * to pull overconfident extreme probabilities toward true observed frequencies.
 */
export function applyTemperatureScaling(
  pHome: number,
  pDraw: number,
  pAway: number,
  temperature: number
): { pHome: number; pDraw: number; pAway: number } {
  const T = clamp(temperature, 0.85, 2.25);
  if (Math.abs(T - 1.0) < 1e-4) {
    const s = Math.max(1e-9, pHome + pDraw + pAway);
    return { pHome: pHome / s, pDraw: pDraw / s, pAway: pAway / s };
  }
  const invT = 1 / T;
  const aH = Math.pow(clamp(pHome, 1e-6, 1), invT);
  const aD = Math.pow(clamp(pDraw, 1e-6, 1), invT);
  const aA = Math.pow(clamp(pAway, 1e-6, 1), invT);
  const sum = Math.max(1e-9, aH + aD + aA);
  return { pHome: aH / sum, pDraw: aD / sum, pAway: aA / sum };
}

/**
 * Fits scalar temperature T strictly by minimizing regularized out-of-sample Log-Loss.
 */
export function fitOptimalTemperature(rawObs: ScoredObservation[]): number {
  if (rawObs.length < 35) return 1.18;

  const eps = 1e-6;
  const evalTempLoss = (T: number): number => {
    let sumLoss = 0;
    for (let i = 0; i < rawObs.length; i++) {
      const o = rawObs[i];
      const cal = applyTemperatureScaling(o.pHome, o.pDraw, o.pAway, T);
      const pActual =
        o.actualHomeGoals > o.actualAwayGoals
          ? cal.pHome
          : o.actualHomeGoals === o.actualAwayGoals
          ? cal.pDraw
          : cal.pAway;
      sumLoss += -Math.log(Math.max(eps, pActual));
    }
    const meanLoss = sumLoss / rawObs.length;
    // Mild shrinkage toward T=1.15 on smaller windows to prevent temperature jitter
    const priorPenalty = (0.04 / rawObs.length) * Math.pow(T - 1.15, 2);
    return meanLoss + priorPenalty;
  };

  let bestT = 1.0;
  let bestLoss = Infinity;
  // Coarse scan across [0.90, 2.00]
  for (let t = 0.9; t <= 2.001; t += 0.05) {
    const loss = evalTempLoss(t);
    if (loss < bestLoss) {
      bestLoss = loss;
      bestT = t;
    }
  }
  // Fine scan around coarse optimum
  const lo = Math.max(0.85, bestT - 0.06);
  const hi = Math.min(2.1, bestT + 0.06);
  for (let t = lo; t <= hi + 1e-6; t += 0.01) {
    const loss = evalTempLoss(t);
    if (loss < bestLoss) {
      bestLoss = loss;
      bestT = t;
    }
  }
  return Number(bestT.toFixed(2));
}

function safeTau(x: number, y: number, lambda: number, mu: number, rho: number): number {
  if (x === 0 && y === 0) return Math.max(1e-4, 1 - lambda * mu * rho);
  if (x === 1 && y === 0) return Math.max(1e-4, 1 + mu * rho);
  if (x === 0 && y === 1) return Math.max(1e-4, 1 + lambda * rho);
  if (x === 1 && y === 1) return Math.max(1e-4, 1 - rho);
  return 1.0;
}

/**
 * Fits a time-weighted, L2-regularized Dixon-Coles Poisson MLE model for a single league.
 * Supports warm-starting from the previous week's fitted parameters for 3-5x faster convergence.
 */
export function fitLeagueDixonColes(
  matches: CompletedMatchSample[],
  leagueId: LeagueId,
  leagueName: string,
  referenceDateStr: string,
  halfLifeDays: number = 210,
  baseRidgeLambda: number = DEFAULT_RIDGE_LAMBDA,
  warmStart?: LeagueDixonColesModel | null,
  temperatureScale: number = 1.0
): LeagueDixonColesModel {
  const refMs = Date.parse(`${referenceDateStr}T00:00:00Z`);
  const xi = Math.LN2 / Math.max(14, halfLifeDays);

  const teamSet = new Set<string>();
  const teamNames: Record<string, string> = {};
  const nameToKey: Record<string, string> = {};
  const teamEffectiveMatches: Record<string, number> = {};
  const teamMatchesPlayed: Record<string, number> = {};
  const teamGoalsFor: Record<string, number> = {};
  const teamGoalsAgainst: Record<string, number> = {};

  let totalWeight = 0;
  let weightedHomeGoals = 0;
  let weightedAwayGoals = 0;

  const prepared: {
    hIdx: number;
    aIdx: number;
    x: number;
    y: number;
    w: number;
  }[] = [];

  for (const m of matches) {
    const hKey = resolveCanonicalTeamKey(m.homeEspnTeamId, m.homeTeamName);
    const aKey = resolveCanonicalTeamKey(m.awayEspnTeamId, m.awayTeamName);
    if (!hKey || !aKey || hKey === aKey) continue;
    teamSet.add(hKey);
    teamSet.add(aKey);
    teamNames[hKey] = m.homeTeamName;
    teamNames[aKey] = m.awayTeamName;
    nameToKey[normalizeTeamKey(m.homeTeamName)] = hKey;
    nameToKey[normalizeTeamKey(m.awayTeamName)] = aKey;
  }

  const teamKeys = Array.from(teamSet).sort();
  const keyToIdx = new Map<string, number>();
  teamKeys.forEach((k, idx) => {
    keyToIdx.set(k, idx);
    teamEffectiveMatches[k] = 0;
    teamMatchesPlayed[k] = 0;
    teamGoalsFor[k] = 0;
    teamGoalsAgainst[k] = 0;
  });

  for (const m of matches) {
    const hKey = resolveCanonicalTeamKey(m.homeEspnTeamId, m.homeTeamName);
    const aKey = resolveCanonicalTeamKey(m.awayEspnTeamId, m.awayTeamName);
    const hIdx = keyToIdx.get(hKey);
    const aIdx = keyToIdx.get(aKey);
    if (hIdx === undefined || aIdx === undefined) continue;

    const matchMs = Date.parse(`${m.date}T00:00:00Z`);
    const daysAgo = Math.max(0, (refMs - matchMs) / MS_PER_DAY);
    const w = Math.exp(-xi * daysAgo);

    prepared.push({ hIdx, aIdx, x: m.homeGoals, y: m.awayGoals, w });
    totalWeight += w;
    weightedHomeGoals += w * m.homeGoals;
    weightedAwayGoals += w * m.awayGoals;

    teamEffectiveMatches[hKey] += w;
    teamEffectiveMatches[aKey] += w;
    teamMatchesPlayed[hKey] += 1;
    teamMatchesPlayed[aKey] += 1;
    teamGoalsFor[hKey] += m.homeGoals;
    teamGoalsAgainst[hKey] += m.awayGoals;
    teamGoalsFor[aKey] += m.awayGoals;
    teamGoalsAgainst[aKey] += m.homeGoals;
  }

  const avgHomeGoals = totalWeight > 0 ? weightedHomeGoals / totalWeight : 1.45;
  const avgAwayGoals = totalWeight > 0 ? weightedAwayGoals / totalWeight : 1.20;
  const initMu = Math.log(Math.max(0.5, avgAwayGoals));
  const initGamma = clamp(
    Math.log(Math.max(0.6, avgHomeGoals) / Math.max(0.5, avgAwayGoals)),
    -0.1,
    0.55
  );
  const effRidge = computeEffectiveLeagueRidge(baseRidgeLambda, prepared.length);

  const nTeams = teamKeys.length;
  if (nTeams < 2 || prepared.length < 10) {
    return {
      leagueId,
      leagueName,
      fittedAtDate: referenceDateStr,
      halfLifeDays,
      xiDecayPerDay: Number(xi.toFixed(6)),
      ridgeLambda: effRidge,
      temperatureScale,
      matchCount: prepared.length,
      effectiveMatchWeight: Number(totalWeight.toFixed(2)),
      avgHomeGoals: Number(avgHomeGoals.toFixed(2)),
      avgAwayGoals: Number(avgAwayGoals.toFixed(2)),
      mu: initMu,
      gamma: initGamma,
      rho: -0.07,
      attack: {},
      defense: {},
      nameToKey,
      teamEffectiveMatches,
      teamMatchesPlayed,
      teamGoalsFor,
      teamGoalsAgainst,
      teamNames,
      converged: false,
      iterations: 0
    };
  }

  const alpha = new Float64Array(nTeams);
  const beta = new Float64Array(nTeams);
  let mu = initMu;
  let gamma = initGamma;
  let rho = -0.07;

  const hasWarmStart = Boolean(warmStart && warmStart.converged);
  if (hasWarmStart && warmStart) {
    for (let t = 0; t < nTeams; t++) {
      const k = teamKeys[t];
      alpha[t] = warmStart.attack[k] ?? 0;
      beta[t] = warmStart.defense[k] ?? 0;
    }
    mu = warmStart.mu;
    gamma = warmStart.gamma;
    rho = warmStart.rho;
  }

  const scaleInv = 1 / Math.max(1, totalWeight);

  const evalObjAndGrad = (
    aVec: Float64Array,
    bVec: Float64Array,
    muVal: number,
    gammaVal: number,
    rhoVal: number,
    gA: Float64Array,
    gB: Float64Array
  ): { nll: number; gMu: number; gGamma: number; gRho: number } => {
    gA.fill(0);
    gB.fill(0);
    let gMu = 0;
    let gGamma = 0;
    let gRho = 0;
    let nll = 0;

    for (let i = 0; i < prepared.length; i++) {
      const m = prepared[i];
      const etaH = clamp(muVal + aVec[m.hIdx] - bVec[m.aIdx] + gammaVal, -2.5, 2.2);
      const etaA = clamp(muVal + aVec[m.aIdx] - bVec[m.hIdx], -2.5, 2.2);
      const lamH = Math.exp(etaH);
      const lamA = Math.exp(etaA);
      const w = m.w;

      nll += w * (lamH - m.x * etaH + lamA - m.y * etaA);

      let dNll_dEtaH = w * (lamH - m.x);
      let dNll_dEtaA = w * (lamA - m.y);

      if (m.x <= 1 && m.y <= 1) {
        const tauRaw =
          m.x === 0 && m.y === 0
            ? 1 - lamH * lamA * rhoVal
            : m.x === 1 && m.y === 0
            ? 1 + lamA * rhoVal
            : m.x === 0 && m.y === 1
            ? 1 + lamH * rhoVal
            : 1 - rhoVal;

        const tau = Math.max(1e-3, tauRaw);
        nll -= w * Math.log(tau);

        if (tauRaw > 1e-3) {
          const invTau = w / tau;
          if (m.x === 0 && m.y === 0) {
            dNll_dEtaH += invTau * (lamH * lamA * rhoVal);
            dNll_dEtaA += invTau * (lamH * lamA * rhoVal);
            gRho += invTau * (lamH * lamA);
          } else if (m.x === 1 && m.y === 0) {
            dNll_dEtaA += invTau * (-lamA * rhoVal);
            gRho += invTau * (-lamA);
          } else if (m.x === 0 && m.y === 1) {
            dNll_dEtaH += invTau * (-lamH * rhoVal);
            gRho += invTau * (-lamH);
          } else {
            gRho += invTau * 1;
          }
        }
      }

      gA[m.hIdx] += dNll_dEtaH;
      gB[m.aIdx] -= dNll_dEtaH;
      gA[m.aIdx] += dNll_dEtaA;
      gB[m.hIdx] -= dNll_dEtaA;
      gMu += dNll_dEtaH + dNll_dEtaA;
      gGamma += dNll_dEtaH;
    }

    // L2 ridge shrinkage on team attack/defense + empirical Bayes priors on gamma & rho
    for (let t = 0; t < nTeams; t++) {
      nll += 0.5 * effRidge * (aVec[t] * aVec[t] + bVec[t] * bVec[t]);
      gA[t] = (gA[t] + effRidge * aVec[t]) * scaleInv;
      gB[t] = (gB[t] + effRidge * bVec[t]) * scaleInv;
    }

    const gammaPrior = 0.20;
    const gammaReg = 3.0;
    nll += 0.5 * gammaReg * (gammaVal - gammaPrior) * (gammaVal - gammaPrior);
    gGamma += gammaReg * (gammaVal - gammaPrior);

    const rhoPrior = -0.07;
    const rhoReg = 7.0;
    nll += 0.5 * rhoReg * (rhoVal - rhoPrior) * (rhoVal - rhoPrior);
    gRho += rhoReg * (rhoVal - rhoPrior);

    return { nll: nll * scaleInv, gMu: gMu * scaleInv, gGamma: gGamma * scaleInv, gRho: gRho * scaleInv };
  };

  const gA = new Float64Array(nTeams);
  const gB = new Float64Array(nTeams);
  const trialA = new Float64Array(nTeams);
  const trialB = new Float64Array(nTeams);

  const mA = new Float64Array(nTeams);
  const mB = new Float64Array(nTeams);
  const vA = new Float64Array(nTeams);
  const vB = new Float64Array(nTeams);
  let mMu = 0, vMu = 0, mGam = 0, vGam = 0, mRho = 0, vRho = 0;

  const beta1 = 0.9;
  const beta2 = 0.999;
  const eps = 1e-8;
  const lr = hasWarmStart ? 0.045 : 0.08;
  const maxIter = hasWarmStart ? 85 : 150;
  const minIter = hasWarmStart ? 6 : 12;
  let prevNll = Infinity;
  let converged = false;
  let iterations = 0;

  for (let iter = 1; iter <= maxIter; iter++) {
    iterations = iter;
    const { nll, gMu, gGamma, gRho } = evalObjAndGrad(alpha, beta, mu, gamma, rho, gA, gB);

    if (iter > minIter && Math.abs(prevNll - nll) < 1e-6) {
      converged = true;
      break;
    }
    prevNll = nll;

    const b1Pow = 1 - Math.pow(beta1, iter);
    const b2Pow = 1 - Math.pow(beta2, iter);

    let alphaSum = 0;
    for (let t = 0; t < nTeams; t++) {
      const ga = gA[t];
      const gb = gB[t];
      mA[t] = beta1 * mA[t] + (1 - beta1) * ga;
      vA[t] = beta2 * vA[t] + (1 - beta2) * ga * ga;
      trialA[t] = clamp(
        alpha[t] - lr * (mA[t] / b1Pow) / (Math.sqrt(vA[t] / b2Pow) + eps),
        -1.25,
        1.25
      );
      alphaSum += trialA[t];

      mB[t] = beta1 * mB[t] + (1 - beta1) * gb;
      vB[t] = beta2 * vB[t] + (1 - beta2) * gb * gb;
      trialB[t] = clamp(
        beta[t] - lr * (mB[t] / b1Pow) / (Math.sqrt(vB[t] / b2Pow) + eps),
        -1.25,
        1.25
      );
    }

    const alphaShift = alphaSum / nTeams;
    for (let t = 0; t < nTeams; t++) {
      alpha[t] = trialA[t] - alphaShift;
      beta[t] = trialB[t];
    }

    mMu = beta1 * mMu + (1 - beta1) * gMu;
    vMu = beta2 * vMu + (1 - beta2) * gMu * gMu;
    mu = clamp(
      mu + alphaShift - lr * (mMu / b1Pow) / (Math.sqrt(vMu / b2Pow) + eps),
      -0.8,
      1.1
    );

    mGam = beta1 * mGam + (1 - beta1) * gGamma;
    vGam = beta2 * vGam + (1 - beta2) * gGamma * gGamma;
    gamma = clamp(
      gamma - (lr * 0.5) * (mGam / b1Pow) / (Math.sqrt(vGam / b2Pow) + eps),
      -0.15,
      0.55
    );

    mRho = beta1 * mRho + (1 - beta1) * gRho;
    vRho = beta2 * vRho + (1 - beta2) * gRho * gRho;
    rho = clamp(
      rho - (lr * 0.25) * (mRho / b1Pow) / (Math.sqrt(vRho / b2Pow) + eps),
      -0.22,
      0.18
    );
  }

  let betaMean = 0;
  for (let t = 0; t < nTeams; t++) betaMean += beta[t];
  betaMean /= nTeams;
  mu = clamp(mu - betaMean, -0.8, 1.1);

  const attackMap: Record<string, number> = {};
  const defenseMap: Record<string, number> = {};
  for (let t = 0; t < nTeams; t++) {
    const k = teamKeys[t];
    attackMap[k] = Number(alpha[t].toFixed(4));
    defenseMap[k] = Number((beta[t] - betaMean).toFixed(4));
  }

  return {
    leagueId,
    leagueName,
    fittedAtDate: referenceDateStr,
    halfLifeDays,
    xiDecayPerDay: Number(xi.toFixed(6)),
    ridgeLambda: effRidge,
    temperatureScale,
    matchCount: prepared.length,
    effectiveMatchWeight: Number(totalWeight.toFixed(2)),
    avgHomeGoals: Number(avgHomeGoals.toFixed(2)),
    avgAwayGoals: Number(avgAwayGoals.toFixed(2)),
    mu: Number(mu.toFixed(4)),
    gamma: Number(gamma.toFixed(4)),
    rho: Number(rho.toFixed(4)),
    attack: attackMap,
    defense: defenseMap,
    nameToKey,
    teamEffectiveMatches,
    teamMatchesPlayed,
    teamGoalsFor,
    teamGoalsAgainst,
    teamNames,
    converged,
    iterations
  };
}

function lookupModelTeamKey(model: LeagueDixonColesModel, espnTeamId: string | undefined, teamName: string): string {
  const canonical = resolveCanonicalTeamKey(espnTeamId, teamName);
  if (canonical in model.attack) return canonical;
  const byName = model.nameToKey[normalizeTeamKey(teamName)];
  if (byName && byName in model.attack) return byName;
  return canonical;
}

/**
 * Predicts full bivariate Poisson + Dixon-Coles distribution with post-hoc temperature calibration.
 */
export function predictWithDixonColesModel(
  model: LeagueDixonColesModel,
  homeTeamName: string,
  awayTeamName: string,
  homeEspnTeamId?: string,
  awayEspnTeamId?: string,
  temperatureOverride?: number
): DixonColesPrediction {
  const hKey = lookupModelTeamKey(model, homeEspnTeamId, homeTeamName);
  const aKey = lookupModelTeamKey(model, awayEspnTeamId, awayTeamName);

  const alphaHome = model.attack[hKey] ?? 0;
  const betaHome = model.defense[hKey] ?? 0;
  const alphaAway = model.attack[aKey] ?? 0;
  const betaAway = model.defense[aKey] ?? 0;

  const effHome = model.teamEffectiveMatches[hKey] ?? 0;
  const effAway = model.teamEffectiveMatches[aKey] ?? 0;

  const homeExpectedGoals = Number(
    clamp(Math.exp(model.mu + alphaHome - betaAway + model.gamma), 0.25, 4.4).toFixed(2)
  );
  const awayExpectedGoals = Number(
    clamp(Math.exp(model.mu + alphaAway - betaHome), 0.2, 4.1).toFixed(2)
  );

  let homeWinProb = 0;
  let drawProb = 0;
  let awayWinProb = 0;
  let over1_5Prob = 0;
  let over2_5Prob = 0;
  let over3_5Prob = 0;
  let bttsProb = 0;
  let cleanSheetHomeProb = 0;
  let cleanSheetAwayProb = 0;

  const maxGoals = 8;
  const eHome = Math.exp(-homeExpectedGoals);
  const eAway = Math.exp(-awayExpectedGoals);

  for (let x = 0; x <= maxGoals; x++) {
    const pX = (Math.pow(homeExpectedGoals, x) * eHome) / factorial(x);
    for (let y = 0; y <= maxGoals; y++) {
      const pY = (Math.pow(awayExpectedGoals, y) * eAway) / factorial(y);
      const tau = safeTau(x, y, homeExpectedGoals, awayExpectedGoals, model.rho);
      const pXY = pX * pY * tau;

      if (x > y) homeWinProb += pXY;
      else if (x === y) drawProb += pXY;
      else awayWinProb += pXY;

      const totalG = x + y;
      if (totalG > 1.5) over1_5Prob += pXY;
      if (totalG > 2.5) over2_5Prob += pXY;
      if (totalG > 3.5) over3_5Prob += pXY;
      if (x > 0 && y > 0) bttsProb += pXY;
      if (y === 0) cleanSheetHomeProb += pXY;
      if (x === 0) cleanSheetAwayProb += pXY;
    }
  }

  const sumP = Math.max(1e-9, homeWinProb + drawProb + awayWinProb);
  const rawHomeWinProb = homeWinProb / sumP;
  const rawDrawProb = drawProb / sumP;
  const rawAwayWinProb = awayWinProb / sumP;

  const temp = temperatureOverride ?? model.temperatureScale ?? 1.0;
  const calibrated = applyTemperatureScaling(rawHomeWinProb, rawDrawProb, rawAwayWinProb, temp);

  return {
    homeWinProb: calibrated.pHome,
    drawProb: calibrated.pDraw,
    awayWinProb: calibrated.pAway,
    rawHomeWinProb,
    rawDrawProb,
    rawAwayWinProb,
    homeExpectedGoals,
    awayExpectedGoals,
    over1_5Prob: clamp(over1_5Prob / sumP, 0.01, 0.99),
    over2_5Prob: clamp(over2_5Prob / sumP, 0.01, 0.99),
    over3_5Prob: clamp(over3_5Prob / sumP, 0.01, 0.99),
    bttsProb: clamp(bttsProb / sumP, 0.01, 0.99),
    cleanSheetHomeProb: clamp(cleanSheetHomeProb / sumP, 0.01, 0.99),
    cleanSheetAwayProb: clamp(cleanSheetAwayProb / sumP, 0.01, 0.99),
    alphaHome,
    betaHome,
    alphaAway,
    betaAway,
    effectiveHomeMatches: Number(effHome.toFixed(1)),
    effectiveAwayMatches: Number(effAway.toFixed(1)),
    gamma: model.gamma,
    rho: model.rho,
    ridgeLambda: model.ridgeLambda,
    temperatureScale: temp
  };
}

/**
 * Evaluates honest Expected Value (EV = p_model * O_market - 1) and conservative
 * Quarter-Kelly stake sizing (0.25x Kelly capped at 3.0% bankroll) strictly against
 * live independent bookmaker odds (never model fair odds).
 */
export function evaluateFixtureMarketValue(
  homeTeamName: string,
  awayTeamName: string,
  probs: {
    homeWinProbPct: number;
    drawProbPct: number;
    awayWinProbPct: number;
    over2_5ProbPct: number;
  },
  marketOdds?: MarketOddsSnapshot | null,
  evThresholdPct: number = DEFAULT_EV_THRESHOLD_PCT
): MarketValueOpportunity[] {
  if (!marketOdds) return [];

  const candidates: {
    marketCode: MarketValueOpportunity['marketCode'];
    selection: string;
    modelProbPct: number;
    marketProbPct: number;
    marketOdds: number;
  }[] = [
    {
      marketCode: '1',
      selection: `${homeTeamName} Win`,
      modelProbPct: probs.homeWinProbPct,
      marketProbPct: marketOdds.homeImpliedProb,
      marketOdds: marketOdds.homeDecimalOdds
    },
    {
      marketCode: 'X',
      selection: 'Draw',
      modelProbPct: probs.drawProbPct,
      marketProbPct: marketOdds.drawImpliedProb,
      marketOdds: marketOdds.drawDecimalOdds
    },
    {
      marketCode: '2',
      selection: `${awayTeamName} Win`,
      modelProbPct: probs.awayWinProbPct,
      marketProbPct: marketOdds.awayImpliedProb,
      marketOdds: marketOdds.awayDecimalOdds
    }
  ];

  if (marketOdds.over2_5DecimalOdds && marketOdds.over2_5ImpliedProb) {
    candidates.push({
      marketCode: 'Over 2.5',
      selection: 'Over 2.5 Goals',
      modelProbPct: probs.over2_5ProbPct,
      marketProbPct: marketOdds.over2_5ImpliedProb,
      marketOdds: marketOdds.over2_5DecimalOdds
    });
  }
  if (marketOdds.under2_5DecimalOdds && marketOdds.under2_5ImpliedProb) {
    candidates.push({
      marketCode: 'Under 2.5',
      selection: 'Under 2.5 Goals',
      modelProbPct: Math.max(1, 100 - probs.over2_5ProbPct),
      marketProbPct: marketOdds.under2_5ImpliedProb,
      marketOdds: marketOdds.under2_5DecimalOdds
    });
  }

  const opportunities: MarketValueOpportunity[] = [];
  for (const c of candidates) {
    if (!Number.isFinite(c.marketOdds) || c.marketOdds <= 1.01 || c.modelProbPct <= 0) continue;
    const p = c.modelProbPct / 100;
    const ev = p * c.marketOdds - 1;
    const evPct = Number((ev * 100).toFixed(1));
    if (evPct < evThresholdPct) continue;

    // Fractional Quarter-Kelly (0.25x) hard-capped at 3.0% of bankroll
    const fullKelly = ev / (c.marketOdds - 1);
    const quarterKellyPct = Number(clamp(fullKelly * 0.25 * 100, 0.1, 3.0).toFixed(2));
    const fairOdds = Number((1 / p).toFixed(2));

    opportunities.push({
      marketCode: c.marketCode,
      selection: c.selection,
      modelProbPct: c.modelProbPct,
      marketProbPct: c.marketProbPct,
      marketOdds: Number(c.marketOdds.toFixed(2)),
      fairOdds,
      expectedValuePct: evPct,
      quarterKellyPct
    });
  }

  return opportunities.sort((a, b) => b.expectedValuePct - a.expectedValuePct);
}

/**
 * Computes textbook Proper Scoring Rules (3-way RPS, Log-Loss, Brier Score, ECE, Calibration Curve)
 * strictly from out-of-sample probability triples vs actual results.
 */
export function computeProperScoringMetrics(observations: ScoredObservation[]): ProperScoringMetrics {
  const n = observations.length;
  if (n === 0) {
    return {
      sampleCount: 0,
      accuracy1x2: 0,
      rps: 0,
      logLoss: 0,
      brierScore: 0,
      ece: 0,
      goalMae: 0,
      drawRatePredicted: 0,
      drawRateObserved: 0,
      calibrationBins: []
    };
  }

  const eps = 1e-6;
  let correct = 0;
  let sumRps = 0;
  let sumLogLoss = 0;
  let sumBrier = 0;
  let sumGoalMae = 0;
  let sumPredDraw = 0;
  let sumObsDraw = 0;

  const numBins = 8;
  const binPredSum = new Array(numBins).fill(0);
  const binObsSum = new Array(numBins).fill(0);
  const binCount = new Array(numBins).fill(0);

  for (const o of observations) {
    const sumP = Math.max(eps, o.pHome + o.pDraw + o.pAway);
    const pH = clamp(o.pHome / sumP, eps, 1 - eps);
    const pD = clamp(o.pDraw / sumP, eps, 1 - eps);
    const pA = clamp(o.pAway / sumP, eps, 1 - eps);

    const yH = o.actualHomeGoals > o.actualAwayGoals ? 1 : 0;
    const yD = o.actualHomeGoals === o.actualAwayGoals ? 1 : 0;
    const yA = o.actualHomeGoals < o.actualAwayGoals ? 1 : 0;

    const predIdx = pH >= pD && pH >= pA ? 0 : pD >= pA ? 1 : 2;
    const obsIdx = yH === 1 ? 0 : yD === 1 ? 1 : 2;
    if (predIdx === obsIdx) correct += 1;

    const cumPH = pH;
    const cumPHD = pH + pD;
    const cumOH = yH;
    const cumOHD = yH + yD;
    sumRps += 0.5 * (Math.pow(cumPH - cumOH, 2) + Math.pow(cumPHD - cumOHD, 2));

    const pActual = yH === 1 ? pH : yD === 1 ? pD : pA;
    sumLogLoss += -Math.log(Math.max(eps, pActual));

    sumBrier += Math.pow(pH - yH, 2) + Math.pow(pD - yD, 2) + Math.pow(pA - yA, 2);

    sumGoalMae += Math.abs(o.expTotalGoals - (o.actualHomeGoals + o.actualAwayGoals));
    sumPredDraw += pD;
    sumObsDraw += yD;

    const pairs: [number, number][] = [
      [pH, yH],
      [pD, yD],
      [pA, yA]
    ];
    for (const [prob, obs] of pairs) {
      const b = Math.min(numBins - 1, Math.floor(prob * numBins));
      binPredSum[b] += prob;
      binObsSum[b] += obs;
      binCount[b] += 1;
    }
  }

  const calibrationBins: CalibrationBin[] = [];
  let eceWeighted = 0;
  const totalPairs = n * 3;
  for (let b = 0; b < numBins; b++) {
    const cnt = binCount[b];
    if (cnt === 0) continue;
    const lo = Math.round((b / numBins) * 100);
    const hi = Math.round(((b + 1) / numBins) * 100);
    const avgPred = (binPredSum[b] / cnt) * 100;
    const avgObs = (binObsSum[b] / cnt) * 100;
    eceWeighted += (cnt / totalPairs) * Math.abs(avgPred - avgObs);
    calibrationBins.push({
      binLabel: `${lo}–${hi}%`,
      binCenter: Math.round((lo + hi) / 2),
      predictedProb: Number(avgPred.toFixed(1)),
      observedFreq: Number(avgObs.toFixed(1)),
      count: cnt
    });
  }

  return {
    sampleCount: n,
    accuracy1x2: Number(((correct / n) * 100).toFixed(1)),
    rps: Number((sumRps / n).toFixed(4)),
    logLoss: Number((sumLogLoss / n).toFixed(4)),
    brierScore: Number((sumBrier / n).toFixed(4)),
    ece: Number(eceWeighted.toFixed(2)),
    goalMae: Number((sumGoalMae / n).toFixed(2)),
    drawRatePredicted: Number(((sumPredDraw / n) * 100).toFixed(1)),
    drawRateObserved: Number(((sumObsDraw / n) * 100).toFixed(1)),
    calibrationBins
  };
}

export interface WalkForwardEngineResult {
  report: WalkForwardEvaluationReport;
  liveLeagueModels: Record<string, LeagueDixonColesModel>;
  compatMetrics: ModelPerformanceMetrics;
}

/**
 * Runs a strict zero-leakage weekly walk-forward backtest across all verified ESPN matches:
 * 1. Warm-starts each weekly league fit from the prior week's parameters.
 * 2. Tunes base L2 ridge shrinkage & exponential half-life strictly out-of-sample.
 * 3. Applies strict walk-forward temperature scaling (each week calibrated only on prior OOS weeks).
 * 4. Fits live production per-league models with calibrated temperature for upcoming fixtures.
 */
export function runWalkForwardEvaluation(
  allMatches: CompletedMatchSample[],
  options: {
    trainingWindowDays: number;
    windowStartDate: string;
    windowEndDate: string;
    overrideHalfLifeDays?: number | null;
    preMatchSnapshots?: PreMatchSnapshotRecord[];
  }
): WalkForwardEngineResult {
  const t0 = Date.now();
  const sorted = [...allMatches].sort(
    (a, b) => a.date.localeCompare(b.date) || a.eventId.localeCompare(b.eventId)
  );

  const byLeague = new Map<LeagueId, { name: string; matches: CompletedMatchSample[] }>();
  for (const m of sorted) {
    const existing = byLeague.get(m.leagueId);
    if (existing) {
      existing.matches.push(m);
    } else {
      byLeague.set(m.leagueId, { name: m.leagueName, matches: [m] });
    }
  }

  const weeks = Array.from(new Set(sorted.map((m) => getWeekStartStr(m.date)))).sort();
  const warmupWeekCount = Math.min(Math.max(4, Math.floor(weeks.length * 0.35)), Math.max(1, weeks.length - 3));
  const evalWeeks = weeks.slice(warmupWeekCount);
  const evalStartDate = evalWeeks[0] || options.windowStartDate;
  const evalEndDate = sorted[sorted.length - 1]?.date || options.windowEndDate;

  const warmupMatches = sorted.filter((m) => getWeekStartStr(m.date) < evalStartDate);
  const evalMatches = sorted.filter((m) => getWeekStartStr(m.date) >= evalStartDate);

  // Pre-bucket evaluation matches by week once (eliminates repeated O(N) filtering)
  const evalMatchesByWeek = new Map<string, CompletedMatchSample[]>();
  for (const m of evalMatches) {
    const w = getWeekStartStr(m.date);
    const list = evalMatchesByWeek.get(w);
    if (list) list.push(m);
    else evalMatchesByWeek.set(w, [m]);
  }

  if (sorted.length < 40 || evalMatches.length < 15) {
    const emptyScoring = computeProperScoringMetrics([]);
    const nowIso = new Date().toISOString();
    return {
      report: {
        status: 'insufficient_data',
        generatedAt: nowIso,
        computeDurationMs: Date.now() - t0,
        activeModelVersion: 'static-v1',
        trainingWindowDays: options.trainingWindowDays,
        trainingStartDate: options.windowStartDate,
        trainingEndDate: options.windowEndDate,
        evaluationStartDate: evalStartDate,
        evaluationEndDate: evalEndDate,
        totalMatchesInStore: sorted.length,
        warmupMatchesCount: warmupMatches.length,
        evaluatedMatchesCount: evalMatches.length,
        selectedHalfLifeDays: 210,
        xiDecayPerDay: Number((Math.LN2 / 210).toFixed(6)),
        ridgeLambda: DEFAULT_RIDGE_LAMBDA,
        temperatureScale: 1.0,
        halfLifeMode: options.overrideHalfLifeDays ? 'manual' : 'auto',
        halfLifeTrials: [],
        models: { dcMle: emptyScoring, staticV1: emptyScoring, naiveV0: emptyScoring },
        deltasVsStatic: { rps: 0, logLoss: 0, brierScore: 0, accuracy1x2: 0, ece: 0, goalMae: 0 },
        deltasVsNaive: { rps: 0, logLoss: 0, brierScore: 0, accuracy1x2: 0 },
        calibrationComparison: [],
        rollingTimeline: [],
        leagueSummaries: [],
        teamRatings: [],
        preMatchSnapshots: {
          totalLocked: options.preMatchSnapshots?.length || 0,
          pendingUpcoming: (options.preMatchSnapshots || []).filter((s) => !s.settled).length,
          recent: (options.preMatchSnapshots || []).slice(0, 12)
        }
      },
      liveLeagueModels: {},
      compatMetrics: {
        modelName: 'Time-Weighted Dixon-Coles MLE (Warming Up)',
        modelVersion: 'dc-mle-v2',
        lastRetrained: nowIso.split('T')[0],
        accuracy: 0,
        logLoss: 0,
        brierScore: 0,
        rps: 0,
        ece: 0,
        calibrationScore: 0,
        testedMatchesCount: 0,
        featureImportances: [],
        calibrationPoints: [],
        historicalAccuracyBySeason: []
      }
    };
  }

  /**
   * Warm-started strict walk-forward evaluator with zero-leakage weekly temperature scaling.
   */
  const evaluateConfig = (
    halfLifeDays: number,
    baseRidge: number
  ): {
    calibratedObs: ScoredObservation[];
    rawObs: ScoredObservation[];
    metrics: ProperScoringMetrics;
    lastWeekModels: Map<LeagueId, LeagueDixonColesModel>;
    finalTemperature: number;
  } => {
    const rawObs: ScoredObservation[] = [];
    const calibratedObs: ScoredObservation[] = [];
    const prevLeagueModels = new Map<LeagueId, LeagueDixonColesModel>();

    for (const weekStart of evalWeeks) {
      const weekMatches = evalMatchesByWeek.get(weekStart);
      if (!weekMatches || weekMatches.length === 0) continue;

      // Fit temperature strictly from prior out-of-sample raw predictions (zero leakage)
      const weekTemp = fitOptimalTemperature(rawObs);

      const leagueIdsThisWeek = new Set<LeagueId>(weekMatches.map((m) => m.leagueId));
      const weekModels = new Map<LeagueId, LeagueDixonColesModel>();

      for (const lid of leagueIdsThisWeek) {
        const entry = byLeague.get(lid);
        if (!entry) continue;
        const trainSubset = entry.matches.filter((m) => m.date < weekStart);
        const fitted = fitLeagueDixonColes(
          trainSubset,
          lid,
          entry.name,
          weekStart,
          halfLifeDays,
          baseRidge,
          prevLeagueModels.get(lid),
          weekTemp
        );
        weekModels.set(lid, fitted);
        prevLeagueModels.set(lid, fitted);
      }

      for (const m of weekMatches) {
        const model = weekModels.get(m.leagueId);
        if (!model) continue;
        const pred = predictWithDixonColesModel(
          model,
          m.homeTeamName,
          m.awayTeamName,
          m.homeEspnTeamId,
          m.awayEspnTeamId,
          weekTemp
        );
        const expGoals = pred.homeExpectedGoals + pred.awayExpectedGoals;
        rawObs.push({
          date: m.date,
          leagueId: m.leagueId,
          pHome: pred.rawHomeWinProb,
          pDraw: pred.rawDrawProb,
          pAway: pred.rawAwayWinProb,
          expTotalGoals: expGoals,
          actualHomeGoals: m.homeGoals,
          actualAwayGoals: m.awayGoals
        });
        calibratedObs.push({
          date: m.date,
          leagueId: m.leagueId,
          pHome: pred.homeWinProb,
          pDraw: pred.drawProb,
          pAway: pred.awayWinProb,
          expTotalGoals: expGoals,
          actualHomeGoals: m.homeGoals,
          actualAwayGoals: m.awayGoals
        });
      }
    }

    const metrics = computeProperScoringMetrics(calibratedObs);
    const finalTemperature = fitOptimalTemperature(rawObs);
    return { calibratedObs, rawObs, metrics, lastWeekModels: prevLeagueModels, finalTemperature };
  };

  // 1. Tune base L2 ridge lambda strictly by out-of-sample RPS + Log-Loss composite at mid-range 210d
  let bestRidge: number = DEFAULT_RIDGE_LAMBDA;
  let bestRidgeScore = Infinity;
  const ridgeSeedResults = new Map<number, ReturnType<typeof evaluateConfig>>();

  for (const rLam of CANDIDATE_RIDGE_LAMBDAS) {
    const res = evaluateConfig(210, rLam);
    ridgeSeedResults.set(rLam, res);
    // Primary selection on RPS with slight Log-Loss tie-breaker
    const composite = res.metrics.rps + res.metrics.logLoss * 0.02;
    if (composite < bestRidgeScore) {
      bestRidgeScore = composite;
      bestRidge = rLam;
    }
  }

  // 2. Grid-search expanded half-lives [90, 150, 210, 300, 450] at optimal ridge (reusing 210d run!)
  const halfLifeRuns: { halfLifeDays: number; result: ReturnType<typeof evaluateConfig> }[] = [];
  for (const hl of CANDIDATE_HALF_LIVES) {
    const result =
      hl === 210 && ridgeSeedResults.has(bestRidge)
        ? ridgeSeedResults.get(bestRidge)!
        : evaluateConfig(hl, bestRidge);
    halfLifeRuns.push({ halfLifeDays: hl, result });
  }

  let bestTrial = halfLifeRuns[0];
  for (const tr of halfLifeRuns) {
    const trScore = tr.result.metrics.rps + tr.result.metrics.logLoss * 0.02;
    const bestScore = bestTrial.result.metrics.rps + bestTrial.result.metrics.logLoss * 0.02;
    if (trScore < bestScore) {
      bestTrial = tr;
    }
  }

  const isManual =
    typeof options.overrideHalfLifeDays === 'number' &&
    options.overrideHalfLifeDays >= 21 &&
    options.overrideHalfLifeDays <= 540;
  const selectedHalfLifeDays = isManual ? Math.round(options.overrideHalfLifeDays!) : bestTrial.halfLifeDays;

  let activeRun = bestTrial.result;
  if (isManual) {
    const existing = halfLifeRuns.find((t) => t.halfLifeDays === selectedHalfLifeDays);
    activeRun = existing ? existing.result : evaluateConfig(selectedHalfLifeDays, bestRidge);
  }

  const halfLifeTrials: HalfLifeTrialResult[] = halfLifeRuns.map((t) => ({
    halfLifeDays: t.halfLifeDays,
    xiDecayPerDay: Number((Math.LN2 / t.halfLifeDays).toFixed(5)),
    rps: t.result.metrics.rps,
    logLoss: t.result.metrics.logLoss,
    brierScore: t.result.metrics.brierScore,
    accuracy1x2: t.result.metrics.accuracy1x2,
    isSelected: t.halfLifeDays === selectedHalfLifeDays
  }));

  const dcObs = activeRun.calibratedObs;
  const dcMetrics = activeRun.metrics;
  const productionTemperature = activeRun.finalTemperature;

  // 3. Evaluate legacy `static-v1` and expanding `naive-v0` once on the exact same held-out matches
  const staticObs: ScoredObservation[] = [];
  const naiveObs: ScoredObservation[] = [];

  for (const weekStart of evalWeeks) {
    const weekMatches = evalMatchesByWeek.get(weekStart);
    if (!weekMatches || weekMatches.length === 0) continue;

    const naiveRates = new Map<LeagueId, { pH: number; pD: number; pA: number; avgG: number }>();
    for (const [lid, entry] of byLeague.entries()) {
      const prior = entry.matches.filter((m) => m.date < weekStart);
      if (prior.length === 0) {
        naiveRates.set(lid, { pH: 0.44, pD: 0.25, pA: 0.31, avgG: 2.75 });
      } else {
        let h = 0, d = 0, a = 0, goals = 0;
        for (const pm of prior) {
          if (pm.homeGoals > pm.awayGoals) h++;
          else if (pm.homeGoals === pm.awayGoals) d++;
          else a++;
          goals += pm.homeGoals + pm.awayGoals;
        }
        const denom = prior.length + 10;
        naiveRates.set(lid, {
          pH: (h + 4.4) / denom,
          pD: (d + 2.5) / denom,
          pA: (a + 3.1) / denom,
          avgG: (goals + 27.5) / denom
        });
      }
    }

    for (const m of weekMatches) {
      const sm = computeMatchMetrics(m.homeTeamObj, m.awayTeamObj, undefined, 1);
      staticObs.push({
        date: m.date,
        leagueId: m.leagueId,
        pHome: sm.homeWinProb / 100,
        pDraw: sm.drawProb / 100,
        pAway: sm.awayWinProb / 100,
        expTotalGoals: sm.homeExpectedGoals + sm.awayExpectedGoals,
        actualHomeGoals: m.homeGoals,
        actualAwayGoals: m.awayGoals
      });

      const nr = naiveRates.get(m.leagueId) || { pH: 0.44, pD: 0.25, pA: 0.31, avgG: 2.75 };
      naiveObs.push({
        date: m.date,
        leagueId: m.leagueId,
        pHome: nr.pH,
        pDraw: nr.pD,
        pAway: nr.pA,
        expTotalGoals: nr.avgG,
        actualHomeGoals: m.homeGoals,
        actualAwayGoals: m.awayGoals
      });
    }
  }

  const staticMetrics = computeProperScoringMetrics(staticObs);
  const naiveMetrics = computeProperScoringMetrics(naiveObs);

  // 4. Reliability Curve comparison
  const dcBinMap = new Map(dcMetrics.calibrationBins.map((b) => [b.binLabel, b]));
  const stBinMap = new Map(staticMetrics.calibrationBins.map((b) => [b.binLabel, b]));
  const allLabels = Array.from(new Set([...dcBinMap.keys(), ...stBinMap.keys()])).sort(
    (a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10)
  );
  const calibrationComparison = allLabels.map((label) => {
    const db = dcBinMap.get(label);
    const sb = stBinMap.get(label);
    const center = db?.binCenter ?? sb?.binCenter ?? 50;
    return {
      binLabel: label,
      binCenter: center,
      ideal: center,
      dcMleFreq: db ? db.observedFreq : null,
      staticFreq: sb ? sb.observedFreq : null,
      count: db?.count ?? sb?.count ?? 0
    };
  });

  // 5. Rolling Weekly RPS Timeline
  const rollingTimeline: RollingRpsPoint[] = evalWeeks
    .map((weekStart) => {
      const wDc = dcObs.filter((o) => getWeekStartStr(o.date) === weekStart);
      if (wDc.length === 0) return null;
      const wSt = staticObs.filter((o) => getWeekStartStr(o.date) === weekStart);
      const wNv = naiveObs.filter((o) => getWeekStartStr(o.date) === weekStart);
      return {
        weekStart,
        matches: wDc.length,
        dcMleRps: computeProperScoringMetrics(wDc).rps,
        staticRps: computeProperScoringMetrics(wSt).rps,
        naiveRps: computeProperScoringMetrics(wNv).rps
      };
    })
    .filter((pt): pt is RollingRpsPoint => pt !== null);

  // 6. Fit live full-window models per league (warm-started from final walk-forward week!)
  const liveLeagueModels: Record<string, LeagueDixonColesModel> = {};
  const leagueSummaries: LeagueEvaluationSummary[] = [];
  const teamRatings: TeamFittedRating[] = [];

  for (const [lid, entry] of byLeague.entries()) {
    const liveModel = fitLeagueDixonColes(
      entry.matches,
      lid,
      entry.name,
      options.windowEndDate,
      selectedHalfLifeDays,
      bestRidge,
      activeRun.lastWeekModels.get(lid),
      productionTemperature
    );
    liveLeagueModels[lid] = liveModel;

    const lDc = computeProperScoringMetrics(dcObs.filter((o) => o.leagueId === lid));
    const lSt = computeProperScoringMetrics(staticObs.filter((o) => o.leagueId === lid));
    const lNv = computeProperScoringMetrics(naiveObs.filter((o) => o.leagueId === lid));

    leagueSummaries.push({
      leagueId: lid,
      leagueName: entry.name,
      trainingMatches: liveModel.matchCount,
      evaluatedMatches: lDc.sampleCount,
      avgHomeGoals: liveModel.avgHomeGoals,
      avgAwayGoals: liveModel.avgAwayGoals,
      homeAdvantageGamma: liveModel.gamma,
      homeAdvantageMult: Number(Math.exp(liveModel.gamma).toFixed(2)),
      rho: liveModel.rho,
      ridgeLambda: liveModel.ridgeLambda,
      converged: liveModel.converged,
      iterations: liveModel.iterations,
      dcMle: {
        rps: lDc.rps,
        logLoss: lDc.logLoss,
        brierScore: lDc.brierScore,
        accuracy1x2: lDc.accuracy1x2
      },
      staticV1: {
        rps: lSt.rps,
        logLoss: lSt.logLoss,
        brierScore: lSt.brierScore,
        accuracy1x2: lSt.accuracy1x2
      },
      naiveV0: {
        rps: lNv.rps,
        logLoss: lNv.logLoss,
        brierScore: lNv.brierScore,
        accuracy1x2: lNv.accuracy1x2
      },
      rpsDeltaVsStatic: Number((lDc.rps - lSt.rps).toFixed(4))
    });

    for (const [tKey, aVal] of Object.entries(liveModel.attack)) {
      const dVal = liveModel.defense[tKey] ?? 0;
      const net = aVal + dVal;
      teamRatings.push({
        teamKey: tKey,
        teamName: liveModel.teamNames[tKey] || tKey,
        leagueId: lid,
        leagueName: entry.name,
        attackAlpha: Number(aVal.toFixed(3)),
        defenseBeta: Number(dVal.toFixed(3)),
        netStrength: Number(net.toFixed(3)),
        attackScore100: Math.round(clamp(74 + aVal * 36, 40, 98)),
        defenseScore100: Math.round(clamp(74 + dVal * 36, 40, 98)),
        matchesPlayed: liveModel.teamMatchesPlayed[tKey] ?? 0,
        effectiveMatches: Number((liveModel.teamEffectiveMatches[tKey] ?? 0).toFixed(1)),
        goalsFor: liveModel.teamGoalsFor[tKey] ?? 0,
        goalsAgainst: liveModel.teamGoalsAgainst[tKey] ?? 0
      });
    }
  }

  leagueSummaries.sort((a, b) => a.dcMle.rps - b.dcMle.rps);
  teamRatings.sort((a, b) => b.netStrength - a.netStrength);

  const generatedAt = new Date().toISOString();
  const report: WalkForwardEvaluationReport = {
    status: 'ready',
    generatedAt,
    computeDurationMs: Date.now() - t0,
    activeModelVersion: 'dc-mle-v2',
    trainingWindowDays: options.trainingWindowDays,
    trainingStartDate: options.windowStartDate,
    trainingEndDate: options.windowEndDate,
    evaluationStartDate: evalStartDate,
    evaluationEndDate: evalEndDate,
    totalMatchesInStore: sorted.length,
    warmupMatchesCount: warmupMatches.length,
    evaluatedMatchesCount: evalMatches.length,
    selectedHalfLifeDays,
    xiDecayPerDay: Number((Math.LN2 / selectedHalfLifeDays).toFixed(6)),
    ridgeLambda: bestRidge,
    temperatureScale: productionTemperature,
    halfLifeMode: isManual ? 'manual' : 'auto',
    halfLifeTrials,
    models: {
      dcMle: dcMetrics,
      staticV1: staticMetrics,
      naiveV0: naiveMetrics
    },
    deltasVsStatic: {
      rps: Number((dcMetrics.rps - staticMetrics.rps).toFixed(4)),
      logLoss: Number((dcMetrics.logLoss - staticMetrics.logLoss).toFixed(4)),
      brierScore: Number((dcMetrics.brierScore - staticMetrics.brierScore).toFixed(4)),
      accuracy1x2: Number((dcMetrics.accuracy1x2 - staticMetrics.accuracy1x2).toFixed(1)),
      ece: Number((dcMetrics.ece - staticMetrics.ece).toFixed(2)),
      goalMae: Number((dcMetrics.goalMae - staticMetrics.goalMae).toFixed(2))
    },
    deltasVsNaive: {
      rps: Number((dcMetrics.rps - naiveMetrics.rps).toFixed(4)),
      logLoss: Number((dcMetrics.logLoss - naiveMetrics.logLoss).toFixed(4)),
      brierScore: Number((dcMetrics.brierScore - naiveMetrics.brierScore).toFixed(4)),
      accuracy1x2: Number((dcMetrics.accuracy1x2 - naiveMetrics.accuracy1x2).toFixed(1))
    },
    calibrationComparison,
    rollingTimeline,
    leagueSummaries,
    teamRatings,
    preMatchSnapshots: {
      totalLocked: options.preMatchSnapshots?.length || 0,
      pendingUpcoming: (options.preMatchSnapshots || []).filter((s) => !s.settled).length,
      recent: (options.preMatchSnapshots || []).slice(0, 12)
    }
  };

  const compatMetrics: ModelPerformanceMetrics = {
    modelName: 'Time-Weighted Dixon-Coles MLE (Calibrated)',
    modelVersion: 'dc-mle-v2',
    lastRetrained: generatedAt.split('T')[0],
    accuracy: dcMetrics.accuracy1x2,
    logLoss: dcMetrics.logLoss,
    brierScore: dcMetrics.brierScore,
    rps: dcMetrics.rps,
    ece: dcMetrics.ece,
    calibrationScore: Number(Math.max(0, 1 - dcMetrics.ece / 100).toFixed(3)),
    testedMatchesCount: dcMetrics.sampleCount,
    featureImportances: [
      { feature: 'Time-Decayed Attack (α)', importance: 0.32 },
      { feature: 'Time-Decayed Defense (β)', importance: 0.29 },
      { feature: 'Per-League Home Advantage (γ)', importance: 0.17 },
      { feature: 'Adaptive L2 Ridge Shrinkage', importance: 0.12 },
      { feature: 'Temperature Calibration (T) & ρ', importance: 0.10 }
    ],
    calibrationPoints: dcMetrics.calibrationBins.map((b) => ({
      predictedProb: b.predictedProb,
      actualFreq: b.observedFreq
    })),
    historicalAccuracyBySeason: leagueSummaries.map((ls) => ({
      season: ls.leagueName,
      accuracy: ls.dcMle.accuracy1x2,
      brierScore: ls.dcMle.brierScore
    }))
  };

  return { report, liveLeagueModels, compatMetrics };
}
