/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import {
  LeagueId,
  PredictionHistoryRecord,
  PredictionMarketType,
  PredictionOutcome,
  PredictionPerformanceSummary
} from '../types';

/**
 * Deterministically maps an analytics engine marketCode to its standardized PredictionMarketType.
 */
export function mapMarketCodeToType(marketCode: string): PredictionMarketType {
  const code = (marketCode || '').trim().toUpperCase();
  if (code === '1' || code === '2' || code === 'X') return '1X2';
  if (code === '1X' || code === '2X' || code === 'X2' || code === '12') return 'DOUBLE_CHANCE';
  if (code === 'GG' || code === 'NG' || code === 'BTTS') return 'BTTS';
  if (code.includes('1.5')) return 'OVER_UNDER_1_5';
  if (code.includes('3.5')) return 'OVER_UNDER_3_5';
  if (code.includes('2.5')) return 'OVER_UNDER_2_5';
  return '1X2';
}

/**
 * Evaluates whether a prediction won or lost based on actual verified final scores.
 * Prefers exact marketCode when provided to avoid ambiguous team-name substring collisions.
 */
export function evaluatePredictionOutcome(
  marketType: PredictionMarketType,
  selection: string,
  homeGoals: number,
  awayGoals: number,
  marketCode?: string
): PredictionOutcome {
  const totalGoals = homeGoals + awayGoals;
  const code = (marketCode || '').trim().toUpperCase();

  // 1. Exact deterministic grading via model marketCode
  if (code) {
    if (code === '1') return homeGoals > awayGoals ? 'WON' : 'LOST';
    if (code === '2') return awayGoals > homeGoals ? 'WON' : 'LOST';
    if (code === 'X') return homeGoals === awayGoals ? 'WON' : 'LOST';
    if (code === '1X') return homeGoals >= awayGoals ? 'WON' : 'LOST';
    if (code === '2X' || code === 'X2') return awayGoals >= homeGoals ? 'WON' : 'LOST';
    if (code === '12') return homeGoals !== awayGoals ? 'WON' : 'LOST';
    if (code === 'GG') return homeGoals > 0 && awayGoals > 0 ? 'WON' : 'LOST';
    if (code === 'NG') return homeGoals === 0 || awayGoals === 0 ? 'WON' : 'LOST';
    if (code === 'OVER 2.5' || code === 'O2.5') return totalGoals >= 3 ? 'WON' : 'LOST';
    if (code === 'UNDER 2.5' || code === 'U2.5') return totalGoals <= 2 ? 'WON' : 'LOST';
    if (code === 'OVER 1.5' || code === 'O1.5') return totalGoals >= 2 ? 'WON' : 'LOST';
    if (code === 'UNDER 1.5' || code === 'U1.5') return totalGoals <= 1 ? 'WON' : 'LOST';
    if (code === 'OVER 3.5' || code === 'O3.5') return totalGoals >= 4 ? 'WON' : 'LOST';
    if (code === 'UNDER 3.5' || code === 'U3.5') return totalGoals <= 3 ? 'WON' : 'LOST';
  }

  // 2. Fallback grading by marketType + selection label
  const lowerSelection = (selection || '').toLowerCase();

  switch (marketType) {
    case '1X2': {
      if (lowerSelection.includes('(away)') || lowerSelection.includes('away win')) {
        return awayGoals > homeGoals ? 'WON' : 'LOST';
      }
      if (lowerSelection.includes('draw')) {
        return homeGoals === awayGoals ? 'WON' : 'LOST';
      }
      return homeGoals > awayGoals ? 'WON' : 'LOST';
    }

    case 'OVER_UNDER_2_5':
      return lowerSelection.includes('under') ? (totalGoals <= 2 ? 'WON' : 'LOST') : (totalGoals >= 3 ? 'WON' : 'LOST');

    case 'OVER_UNDER_1_5':
      return lowerSelection.includes('under') ? (totalGoals <= 1 ? 'WON' : 'LOST') : (totalGoals >= 2 ? 'WON' : 'LOST');

    case 'OVER_UNDER_3_5':
      return lowerSelection.includes('under') ? (totalGoals <= 3 ? 'WON' : 'LOST') : (totalGoals >= 4 ? 'WON' : 'LOST');

    case 'BTTS': {
      const bothScored = homeGoals > 0 && awayGoals > 0;
      if (lowerSelection.includes('no') || lowerSelection.includes('clean sheet') || lowerSelection.includes('ng')) {
        return !bothScored ? 'WON' : 'LOST';
      }
      return bothScored ? 'WON' : 'LOST';
    }

    case 'DOUBLE_CHANCE': {
      if (lowerSelection.includes('2x') || lowerSelection.includes('x2') || lowerSelection.includes('away or draw')) {
        return awayGoals >= homeGoals ? 'WON' : 'LOST';
      }
      if (lowerSelection.includes('12') || lowerSelection.includes('no draw')) {
        return homeGoals !== awayGoals ? 'WON' : 'LOST';
      }
      return homeGoals >= awayGoals ? 'WON' : 'LOST';
    }

    case 'VALUE_PLAY': {
      if (lowerSelection.includes('over 2.5')) return totalGoals >= 3 ? 'WON' : 'LOST';
      if (lowerSelection.includes('under 2.5')) return totalGoals <= 2 ? 'WON' : 'LOST';
      if (lowerSelection.includes('draw')) return homeGoals === awayGoals ? 'WON' : 'LOST';
      if (lowerSelection.includes('away')) return awayGoals > homeGoals ? 'WON' : 'LOST';
      return homeGoals > awayGoals ? 'WON' : 'LOST';
    }

    default:
      return 'LOST';
  }
}

/**
 * Calculates profit and payout in flat units for a settled prediction.
 */
export function calculateProfitUnits(
  status: PredictionOutcome,
  closingOdds: number,
  stakeUnits: number = 1.0
): { profitUnits: number; payoutUnits: number } {
  if (status === 'WON') {
    const profit = Number(((closingOdds - 1) * stakeUnits).toFixed(2));
    const payout = Number((closingOdds * stakeUnits).toFixed(2));
    return { profitUnits: profit, payoutUnits: payout };
  }
  if (status === 'LOST') {
    return { profitUnits: -stakeUnits, payoutUnits: 0 };
  }
  return { profitUnits: 0, payoutUnits: stakeUnits };
}

/**
 * Strict Verified-Only Policy: Static June–August mock records are permanently removed.
 * All prediction history entries must originate from verified completed ESPN matches.
 */
export const DEFAULT_PREDICTION_HISTORY: PredictionHistoryRecord[] = [];

/**
 * Computes aggregate summary statistics, market accuracy, Top 7 league breakdown,
 * and daily-aggregated cumulative P&L progression from live verified records.
 */
export function computePerformanceSummary(records: PredictionHistoryRecord[]): PredictionPerformanceSummary {
  const totalPredictions = records.length;
  const settled = records.filter((r) => r.status !== 'PENDING');
  const settledCount = settled.length;
  const won = settled.filter((r) => r.status === 'WON');
  const lost = settled.filter((r) => r.status === 'LOST');
  const voided = settled.filter((r) => r.status === 'VOID');
  const pending = records.filter((r) => r.status === 'PENDING');

  const wonCount = won.length;
  const lostCount = lost.length;
  const voidCount = voided.length;
  const pendingCount = pending.length;

  const validDecisive = wonCount + lostCount;
  const strikeRate = validDecisive > 0 ? Number(((wonCount / validDecisive) * 100).toFixed(1)) : 0;

  const totalUnitsStaked = Number(settled.reduce((acc, r) => acc + (r.stakeUnits || 1.0), 0).toFixed(2));
  const netProfitUnits = Number(settled.reduce((acc, r) => acc + r.profitUnits, 0).toFixed(2));
  const roiPercentage = totalUnitsStaked > 0 ? Number(((netProfitUnits / totalUnitsStaked) * 100).toFixed(1)) : 0;

  const totalClosingOdds = settled.reduce((acc, r) => acc + r.closingOdds, 0);
  const averageOdds = settledCount > 0 ? Number((totalClosingOdds / settledCount).toFixed(2)) : 0;

  // Chronological order (oldest -> newest) for streaks and cumulative P&L progression
  const chrono = [...settled].sort(
    (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id)
  );

  let maxStreak = 0;
  let currentStreakCount = 0;
  let currentStreakType: 'W' | 'L' | 'NONE' = 'NONE';

  for (const item of chrono) {
    if (item.status === 'WON') {
      if (currentStreakType === 'W') {
        currentStreakCount++;
      } else {
        currentStreakType = 'W';
        currentStreakCount = 1;
      }
      if (currentStreakCount > maxStreak) maxStreak = currentStreakCount;
    } else if (item.status === 'LOST') {
      if (currentStreakType === 'L') {
        currentStreakCount++;
      } else {
        currentStreakType = 'L';
        currentStreakCount = 1;
      }
    }
  }

  // Market breakdown across all graded model markets
  const markets: { type: PredictionMarketType; label: string }[] = [
    { type: 'OVER_UNDER_1_5', label: 'Over / Under 1.5 Goals' },
    { type: 'DOUBLE_CHANCE', label: 'Double Chance (1X / 2X)' },
    { type: '1X2', label: '1X2 Match Winner' },
    { type: 'OVER_UNDER_2_5', label: 'Over / Under 2.5 Goals' },
    { type: 'OVER_UNDER_3_5', label: 'Over / Under 3.5 Goals' },
    { type: 'BTTS', label: 'Both Teams to Score (GG / NG)' },
    { type: 'VALUE_PLAY', label: 'Value Play' }
  ];

  const marketBreakdown = markets
    .map((m) => {
      const subset = settled.filter((r) => r.marketType === m.type);
      const mWon = subset.filter((r) => r.status === 'WON').length;
      const mLost = subset.filter((r) => r.status === 'LOST').length;
      const mStaked = subset.reduce((acc, r) => acc + (r.stakeUnits || 1), 0);
      const mProfit = subset.reduce((acc, r) => acc + r.profitUnits, 0);
      const mDecisive = mWon + mLost;
      const mStrike = mDecisive > 0 ? Number(((mWon / mDecisive) * 100).toFixed(1)) : 0;
      const mRoi = mStaked > 0 ? Number(((mProfit / mStaked) * 100).toFixed(1)) : 0;

      return {
        marketType: m.type,
        marketLabel: m.label,
        total: subset.length,
        won: mWon,
        lost: mLost,
        strikeRate: mStrike,
        profitUnits: Number(mProfit.toFixed(2)),
        roi: mRoi
      };
    })
    .filter((m) => m.total > 0)
    .sort((a, b) => b.total - a.total);

  // Full Top 7 European leagues breakdown
  const leagues: { id: LeagueId; name: string }[] = [
    { id: 'epl', name: 'Premier League' },
    { id: 'laliga', name: 'La Liga' },
    { id: 'bundesliga', name: 'Bundesliga' },
    { id: 'seriea', name: 'Serie A' },
    { id: 'ligue1', name: 'Ligue 1' },
    { id: 'eredivisie', name: 'Eredivisie' },
    { id: 'ligaportugal', name: 'Liga Portugal' }
  ];

  const leagueBreakdown = leagues.map((l) => {
    const subset = settled.filter((r) => r.leagueId === l.id);
    const lWon = subset.filter((r) => r.status === 'WON').length;
    const lLost = subset.filter((r) => r.status === 'LOST').length;
    const lProfit = subset.reduce((acc, r) => acc + r.profitUnits, 0);
    const lDecisive = lWon + lLost;
    const lStrike = lDecisive > 0 ? Number(((lWon / lDecisive) * 100).toFixed(1)) : 0;

    return {
      leagueId: l.id,
      leagueName: l.name,
      total: subset.length,
      won: lWon,
      lost: lLost,
      strikeRate: lStrike,
      profitUnits: Number(lProfit.toFixed(2))
    };
  });

  // Daily-aggregated Cumulative P&L Timeline (keeps 90-day AreaChart smooth & readable)
  const byDate = new Map<string, { profit: number; won: number; lost: number }>();
  for (const rec of chrono) {
    const bucket = byDate.get(rec.date) || { profit: 0, won: 0, lost: 0 };
    bucket.profit += rec.profitUnits;
    if (rec.status === 'WON') bucket.won += 1;
    if (rec.status === 'LOST') bucket.lost += 1;
    byDate.set(rec.date, bucket);
  }

  let cumProfit = 0;
  let cumWon = 0;
  let cumDecisive = 0;

  const timelineTrends = Array.from(byDate.entries())
    .sort(([dA], [dB]) => dA.localeCompare(dB))
    .map(([dateStr, day]) => {
      cumProfit += day.profit;
      cumWon += day.won;
      cumDecisive += day.won + day.lost;
      const currentRate = cumDecisive > 0 ? Number(((cumWon / cumDecisive) * 100).toFixed(1)) : 0;

      const [y, m, d] = dateStr.split('-').map(Number);
      const label = new Date(Date.UTC(y, (m || 1) - 1, d || 1)).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
      });

      return {
        date: label,
        cumulativeProfit: Number(cumProfit.toFixed(2)),
        strikeRate: currentRate,
        won: day.won,
        lost: day.lost
      };
    });

  return {
    totalPredictions,
    settledPredictions: settledCount,
    wonCount,
    lostCount,
    voidCount,
    pendingCount,
    strikeRate,
    totalUnitsStaked,
    netProfitUnits,
    roiPercentage,
    longestWinStreak: maxStreak,
    currentStreak: { type: currentStreakType, count: currentStreakCount },
    averageOdds,
    marketBreakdown,
    leagueBreakdown,
    timelineTrends
  };
}

const LEGACY_STORAGE_KEY = 'soccermatrix_prediction_history';
const VERIFIED_STORAGE_KEY = 'footymetrics_verified_history_v2';

export interface StoredVerifiedHistoryPayload {
  records: PredictionHistoryRecord[];
  syncedAt: string | null;
  windowStartDate?: string;
  windowEndDate?: string;
}

/**
 * Reads cached verified ESPN history from localStorage (purging legacy August static records).
 */
export function getStoredPredictionHistory(): StoredVerifiedHistoryPayload {
  if (typeof window === 'undefined') {
    return { records: [], syncedAt: null };
  }
  try {
    // Automatically purge legacy static benchmark storage if present
    localStorage.removeItem(LEGACY_STORAGE_KEY);

    const raw = localStorage.getItem(VERIFIED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.records)) {
        // Guard: only hydrate verified ESPN records
        const verifiedOnly = parsed.records.filter(
          (r: PredictionHistoryRecord) => r?.verification?.sourceEventId
        );
        return {
          records: verifiedOnly,
          syncedAt: typeof parsed.syncedAt === 'string' ? parsed.syncedAt : null,
          windowStartDate: parsed.windowStartDate,
          windowEndDate: parsed.windowEndDate
        };
      }
    }
  } catch (err) {
    console.warn('Could not read verified prediction history cache:', err);
  }
  return { records: [], syncedAt: null };
}

/**
 * Persists verified ESPN history payload to browser localStorage for instant re-opening.
 */
export function savePredictionHistoryToStorage(payload: StoredVerifiedHistoryPayload): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    localStorage.setItem(VERIFIED_STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn('Failed to persist verified prediction history cache:', err);
  }
}
