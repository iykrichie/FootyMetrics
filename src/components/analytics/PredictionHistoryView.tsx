/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useState, useEffect, useMemo, useDeferredValue, useCallback } from 'react';
import {
  Fixture,
  League,
  PredictionHistoryRecord,
  PredictionMarketType,
  PredictionOutcome,
  PredictionPerformanceSummary
} from '../../types';
import {
  getStoredPredictionHistory,
  savePredictionHistoryToStorage,
  computePerformanceSummary
} from '../../data/predictionHistoryData';
import { LEAGUES, LEAGUE_MAP } from '../../data/leaguesConfig';
import { TeamLogo } from '../common/TeamLogo';
import {
  CheckCircle2,
  XCircle,
  TrendingUp,
  Search,
  Download,
  RefreshCw,
  Award,
  Flame,
  Layers,
  BarChart3,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  ShieldAlert,
  Info,
  X,
  RotateCcw
} from 'lucide-react';
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';

interface PredictionHistoryViewProps {
  fixtures?: Fixture[];
  leagues?: League[];
  onSummaryUpdated?: (summary: PredictionPerformanceSummary) => void;
}

const PAGE_SIZE = 30;

function formatHistoryDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    });
  }
  return dateStr;
}

function formatShortWindow(start?: string, end?: string): string {
  if (!start || !end) return 'Last 90 Days';
  const fmt = (s: string) => {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(Date.UTC(y, (m || 1) - 1, d || 1)).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC'
    });
  };
  return `${fmt(start)} – ${fmt(end)}`;
}

export const PredictionHistoryView: React.FC<PredictionHistoryViewProps> = ({
  leagues = LEAGUES,
  onSummaryUpdated
}) => {
  const initialCache = useMemo(() => getStoredPredictionHistory(), []);
  const [records, setRecords] = useState<PredictionHistoryRecord[]>(initialCache.records);
  const [syncedAt, setSyncedAt] = useState<string | null>(initialCache.syncedAt);
  const [windowRange, setWindowRange] = useState<{ start?: string; end?: string }>({
    start: initialCache.windowStartDate,
    end: initialCache.windowEndDate
  });
  const [isLoading, setIsLoading] = useState<boolean>(initialCache.records.length === 0);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [isUnavailable, setIsUnavailable] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Filters & progressive pagination
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = useDeferredValue(searchQuery);
  const [outcomeFilter, setOutcomeFilter] = useState<'ALL' | PredictionOutcome>('ALL');
  const [marketFilter, setMarketFilter] = useState<'ALL' | PredictionMarketType>('ALL');
  const [leagueFilter, setLeagueFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'profit-desc' | 'odds-desc'>('date-desc');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [expandedRecordIds, setExpandedRecordIds] = useState<Set<string>>(new Set());

  const applyServerPayload = useCallback(
    (data: any) => {
      if (data?.error === 'HISTORY_DATA_UNAVAILABLE' && (!Array.isArray(data.records) || data.records.length === 0)) {
        setIsUnavailable(true);
        setErrorMessage(data.message || 'Verified ESPN completed match history is temporarily unavailable.');
        setRecords([]);
        return;
      }

      if (data && Array.isArray(data.records)) {
        const verifiedOnly = data.records.filter(
          (r: PredictionHistoryRecord) => r?.verification?.sourceEventId
        );
        setRecords(verifiedOnly);
        setSyncedAt(data.syncedAt || new Date().toISOString());
        setWindowRange({ start: data.windowStartDate, end: data.windowEndDate });
        setIsUnavailable(verifiedOnly.length === 0);
        setErrorMessage(verifiedOnly.length === 0 ? 'No verified completed matches returned for this 90-day window.' : null);

        savePredictionHistoryToStorage({
          records: verifiedOnly,
          syncedAt: data.syncedAt || new Date().toISOString(),
          windowStartDate: data.windowStartDate,
          windowEndDate: data.windowEndDate
        });
      }
    },
    []
  );

  // Fetch live 90-day verified history from Express server on mount
  useEffect(() => {
    const controller = new AbortController();
    if (records.length === 0) {
      setIsLoading(true);
    }

    fetch('/api/predictions/history', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        applyServerPayload(data);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        console.warn('Could not load live verified history:', err);
        setIsLoading(false);
        if (records.length === 0) {
          setIsUnavailable(true);
          setErrorMessage('Unable to reach verified ESPN history service. No fallback or fabricated results are displayed.');
        }
      });

    return () => controller.abort();
  }, [applyServerPayload]);

  // Manual incremental sync for newly finished matches
  const handleSyncLatest = useCallback(async () => {
    setIsSyncing(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/predictions/history/sync', { method: 'POST' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      applyServerPayload(data);
    } catch (err) {
      console.warn('History sync failed:', err);
      if (records.length === 0) {
        setIsUnavailable(true);
        setErrorMessage('Failed to refresh verified ESPN match results.');
      }
    } finally {
      setIsSyncing(false);
    }
  }, [applyServerPayload, records.length]);

  // Reset visible pagination whenever filters or sort change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [outcomeFilter, marketFilter, leagueFilter, sortBy, deferredSearch]);

  // Live audited summary across all 90-day verified matches
  const summary: PredictionPerformanceSummary = useMemo(() => {
    return computePerformanceSummary(records);
  }, [records]);

  // Propagate live audited summary up to App so the Fixtures KPI card stays honest and synced
  useEffect(() => {
    if (onSummaryUpdated && summary.settledPredictions > 0) {
      onSummaryUpdated(summary);
    }
  }, [summary, onSummaryUpdated]);

  // Best-performing market (computed dynamically, never hardcoded)
  const bestMarket = useMemo(() => {
    if (summary.marketBreakdown.length === 0) return null;
    return [...summary.marketBreakdown].sort((a, b) => b.strikeRate - a.strikeRate || b.total - a.total)[0];
  }, [summary.marketBreakdown]);

  // Filtered and sorted records
  const filteredRecords = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return records
      .filter((rec) => {
        if (outcomeFilter !== 'ALL' && rec.status !== outcomeFilter) return false;
        if (marketFilter !== 'ALL' && rec.marketType !== marketFilter) return false;
        if (leagueFilter !== 'ALL' && rec.leagueId !== leagueFilter) return false;
        if (q) {
          const matches =
            rec.matchName.toLowerCase().includes(q) ||
            rec.homeTeam.toLowerCase().includes(q) ||
            rec.awayTeam.toLowerCase().includes(q) ||
            rec.selection.toLowerCase().includes(q) ||
            rec.leagueName.toLowerCase().includes(q);
          if (!matches) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
        if (sortBy === 'date-asc') return a.date.localeCompare(b.date) || a.id.localeCompare(b.id);
        if (sortBy === 'profit-desc') return b.profitUnits - a.profitUnits;
        if (sortBy === 'odds-desc') return b.closingOdds - a.closingOdds;
        return 0;
      });
  }, [records, outcomeFilter, marketFilter, leagueFilter, deferredSearch, sortBy]);

  const visibleRecords = useMemo(
    () => filteredRecords.slice(0, visibleCount),
    [filteredRecords, visibleCount]
  );

  const hasActiveFilters =
    outcomeFilter !== 'ALL' ||
    marketFilter !== 'ALL' ||
    leagueFilter !== 'ALL' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setOutcomeFilter('ALL');
    setMarketFilter('ALL');
    setLeagueFilter('ALL');
    setSearchQuery('');
  };

  const toggleExpand = (id: string) => {
    setExpandedRecordIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Export filtered verified records to CSV
  const handleExportCSV = () => {
    const headers = [
      'Date',
      'League',
      'Match',
      'FT Score',
      'Market Code',
      'Market',
      'Top Model Pick',
      'Confidence %',
      'Fair Odds',
      'Status',
      'Profit (u)',
      'ESPN Event ID'
    ];
    const rows = filteredRecords.map((r) => [
      r.date,
      `"${r.leagueName}"`,
      `"${r.matchName}"`,
      `"${r.actualScore || ''}"`,
      `"${r.marketCode || ''}"`,
      `"${r.marketLabel}"`,
      `"${r.selection}"`,
      `${r.predictedProbability}%`,
      r.fairOdds.toFixed(2),
      r.status,
      r.profitUnits.toFixed(2),
      r.verification?.sourceEventId || ''
    ]);

    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FootyMetrics_Verified_History_90d_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const latestMatchDate = records.length > 0 ? records[0].date : null;

  return (
    <div className="space-y-6">
      {/* 1. CLEAN EDITORIAL HEADER */}
      <section className="pb-5 border-b border-slate-200/80 dark:border-slate-800/80 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Prediction History Ledger
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Live Verified ESPN Results</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-num">{formatShortWindow(windowRange.start, windowRange.end)}</span>
            <span aria-hidden="true">·</span>
            <span>Top 7 Leagues</span>
            <span aria-hidden="true">·</span>
            <span>Graded on Top Model Pick</span>
            {latestMatchDate && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Latest result: <strong className="font-num font-medium text-slate-700 dark:text-slate-300">{latestMatchDate}</strong>
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSyncLatest}
            disabled={isSyncing}
            className="px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Results'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            disabled={filteredRecords.length === 0}
            className="px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold bg-white dark:bg-[#111827] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </section>

      {/* COLD LOADING SKELETON */}
      {isLoading && records.length === 0 ? (
        <div className="space-y-5 animate-pulse">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-3 w-28 bg-slate-100 dark:bg-slate-800/70 rounded" />
              </div>
            ))}
          </div>
          <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <div className="h-4 w-56 bg-slate-200 dark:bg-slate-800 rounded" />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Syncing and grading the last 90 days of completed ESPN fixtures across all Top 7 European leagues...
            </p>
            <div className="h-48 rounded-lg bg-slate-100 dark:bg-slate-800/50" />
          </div>
        </div>
      ) : isUnavailable && records.length === 0 ? (
        /* HONEST UNAVAILABLE STATE (ZERO FABRICATED FALLBACK) */
        <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 py-14 px-6 text-center space-y-3">
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto border border-amber-200 dark:border-amber-800/60">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h2 className="font-heading font-bold text-base text-slate-900 dark:text-white">
            Verified history unavailable
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            {errorMessage || 'Official completed ESPN match data could not be reached. Under strict integrity rules, static or fabricated historical results are never displayed.'}
          </p>
          <button
            type="button"
            onClick={handleSyncLatest}
            disabled={isSyncing}
            className="mt-2 px-4 py-2.5 min-h-[42px] bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-xs inline-flex items-center gap-2 transition-colors disabled:opacity-60"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isSyncing ? 'Retrying...' : 'Retry Sync'}</span>
          </button>
        </div>
      ) : (
        <>
          {/* 2. 5-COLUMN TABULAR KPI STRIP */}
          <section aria-label="Audited performance summary" className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="bg-white dark:bg-[#111827] px-4 py-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>Model Strike Rate</span>
                <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <p className="font-num text-2xl font-bold text-slate-900 dark:text-white mt-1">
                {summary.strikeRate}%
              </p>
              <p className="font-num text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{summary.wonCount} Won</span>
                <span> · </span>
                <span className="font-semibold text-rose-600 dark:text-rose-400">{summary.lostCount} Lost</span>
              </p>
            </div>

            <div className="bg-white dark:bg-[#111827] px-4 py-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>Net Profit (Flat 1u)</span>
                <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className={`font-num text-2xl font-bold mt-1 ${
                summary.netProfitUnits >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}>
                {summary.netProfitUnits >= 0 ? `+${summary.netProfitUnits.toFixed(2)}` : summary.netProfitUnits.toFixed(2)}u
              </p>
              <p className="font-num text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Staked: {summary.totalUnitsStaked.toFixed(0)}u
              </p>
            </div>

            <div className="bg-white dark:bg-[#111827] px-4 py-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>Yield / ROI</span>
                <BarChart3 className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className={`font-num text-2xl font-bold mt-1 ${
                summary.roiPercentage >= 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}>
                {summary.roiPercentage >= 0 ? `+${summary.roiPercentage}%` : `${summary.roiPercentage}%`}
              </p>
              <p className="font-num text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {summary.settledPredictions} verified games
              </p>
            </div>

            <div className="bg-white dark:bg-[#111827] px-4 py-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>Current Streak</span>
                <Flame className="w-3.5 h-3.5 text-amber-500" />
              </div>
              <p className="font-num text-2xl font-bold text-slate-900 dark:text-white mt-1">
                {summary.currentStreak.count}{' '}
                <span className="text-base font-semibold text-slate-600 dark:text-slate-300">
                  {summary.currentStreak.type === 'W' ? 'W' : summary.currentStreak.type === 'L' ? 'L' : '—'}
                </span>
              </p>
              <p className="font-num text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Best run: <strong className="text-slate-700 dark:text-slate-300">{summary.longestWinStreak} Wins</strong>
              </p>
            </div>

            <div className="bg-white dark:bg-[#111827] px-4 py-3.5 rounded-xl border border-slate-200/90 dark:border-slate-800/90 col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>Avg Fair Odds</span>
                <Layers className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <p className="font-num text-2xl font-bold text-slate-900 dark:text-white mt-1">
                @{summary.averageOdds.toFixed(2)}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Dixon-Coles fair benchmark
              </p>
            </div>
          </section>

          {/* 3. CUMULATIVE P&L CURVE + DYNAMIC MARKET ACCURACY */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white dark:bg-[#111827] p-5 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                    Cumulative Profit &amp; Loss Progression
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Daily flat-stake unit curve across settled Top 7 league matchdays (1.0u per match)
                  </p>
                </div>
                <span className={`font-num text-xs font-bold whitespace-nowrap ${
                  summary.netProfitUnits >= 0
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}>
                  {summary.netProfitUnits >= 0 ? `+${summary.netProfitUnits.toFixed(2)}u` : `${summary.netProfitUnits.toFixed(2)}u`}
                </span>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={summary.timelineTrends} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="verifiedProfitGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={summary.netProfitUnits >= 0 ? '#059669' : '#e11d48'} stopOpacity={0.25} />
                        <stop offset="95%" stopColor={summary.netProfitUnits >= 0 ? '#059669' : '#e11d48'} stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#94a3b8" opacity={0.18} />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#64748b" minTickGap={24} />
                    <YAxis tick={{ fontSize: 10 }} stroke="#64748b" unit="u" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#1e293b',
                        borderRadius: '10px',
                        fontSize: '11px',
                        color: '#fff'
                      }}
                      formatter={(val: any) => [`${Number(val) >= 0 ? '+' : ''}${val}u`, 'Cumulative P&L']}
                      labelFormatter={(label) => `Matchday: ${label}`}
                    />
                    <Area
                      type="monotone"
                      dataKey="cumulativeProfit"
                      stroke={summary.netProfitUnits >= 0 ? '#059669' : '#e11d48'}
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#verifiedProfitGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Market Breakdown */}
            <div className="bg-white dark:bg-[#111827] p-5 rounded-xl border border-slate-200/90 dark:border-slate-800/90 flex flex-col justify-between">
              <div>
                <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  Accuracy by Market
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-4">
                  Top model pick hit rate per market category
                </p>

                <div className="space-y-3.5">
                  {summary.marketBreakdown.map((mb) => (
                    <div key={mb.marketType} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                          {mb.marketLabel}
                        </span>
                        <div className="font-num flex items-center gap-2 shrink-0">
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {mb.won}/{mb.total}
                          </span>
                          <span className="font-semibold text-slate-900 dark:text-white min-w-[40px] text-right">
                            {mb.strikeRate}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                          style={{ width: `${mb.strikeRate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {bestMarket && (
                <div className="pt-3.5 mt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
                  <span className="truncate">
                    Top Hit Rate: <strong className="text-slate-800 dark:text-slate-200">{bestMarket.marketLabel}</strong>
                  </span>
                  <span className={`font-num font-semibold shrink-0 ${
                    bestMarket.profitUnits >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}>
                    {bestMarket.profitUnits >= 0 ? `+${bestMarket.profitUnits.toFixed(2)}u` : `${bestMarket.profitUnits.toFixed(2)}u`}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* 4. TOP 7 EUROPEAN LEAGUES PERFORMANCE STRIP (Clickable League Filter) */}
          <section aria-label="Performance by league" className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                Top 7 League Audit Breakdown
              </h2>
              {leagueFilter !== 'ALL' && (
                <button
                  type="button"
                  onClick={() => setLeagueFilter('ALL')}
                  className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  Show all 7 leagues
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {summary.leagueBreakdown.map((lb) => {
                const meta = LEAGUE_MAP[lb.leagueId];
                const isSelected = leagueFilter === lb.leagueId;
                return (
                  <button
                    key={lb.leagueId}
                    type="button"
                    onClick={() => setLeagueFilter(isSelected ? 'ALL' : lb.leagueId)}
                    className={`text-left px-3 py-2.5 rounded-xl border transition-colors ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white'
                        : 'bg-white dark:bg-[#111827] border-slate-200/90 dark:border-slate-800/90 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold truncate">
                      <span aria-hidden="true">{meta?.flag}</span>
                      <span className="truncate">{lb.leagueName}</span>
                    </div>
                    <div className="font-num flex items-baseline justify-between mt-1.5 text-[11px]">
                      <span className={isSelected ? 'font-bold' : 'font-bold text-slate-900 dark:text-white'}>
                        {lb.strikeRate}%
                      </span>
                      <span className={isSelected ? 'opacity-80' : 'text-slate-500 dark:text-slate-400'}>
                        {lb.won}/{lb.total}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5. FILTER, SEARCH & SORT TOOLBAR */}
          <section className="space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Outcome Segmented Control */}
              <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg border border-slate-200/70 dark:border-slate-700/70 self-start">
                <button
                  type="button"
                  onClick={() => setOutcomeFilter('ALL')}
                  className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    outcomeFilter === 'ALL'
                      ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white font-semibold shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  All (<span className="font-num">{records.length}</span>)
                </button>
                <button
                  type="button"
                  onClick={() => setOutcomeFilter('WON')}
                  className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    outcomeFilter === 'WON'
                      ? 'bg-emerald-600 text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Won (<span className="font-num">{summary.wonCount}</span>)
                </button>
                <button
                  type="button"
                  onClick={() => setOutcomeFilter('LOST')}
                  className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    outcomeFilter === 'LOST'
                      ? 'bg-rose-600 text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Lost (<span className="font-num">{summary.lostCount}</span>)
                </button>
              </div>

              {/* Search, League, Market & Sort Controls */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                <div className="relative flex-1 sm:flex-initial min-w-[180px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search club or matchup..."
                    aria-label="Search club or matchup"
                    className="w-full sm:w-52 pl-9 pr-3 py-2 min-h-[40px] sm:min-h-[38px] text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <select
                  value={leagueFilter}
                  onChange={(e) => setLeagueFilter(e.target.value)}
                  aria-label="Filter by league"
                  className="py-2 px-3 min-h-[40px] sm:min-h-[38px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="ALL">All 7 Leagues</option>
                  {leagues.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>

                <select
                  value={marketFilter}
                  onChange={(e) => setMarketFilter(e.target.value as 'ALL' | PredictionMarketType)}
                  aria-label="Filter by market"
                  className="py-2 px-3 min-h-[40px] sm:min-h-[38px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="ALL">All Markets</option>
                  <option value="OVER_UNDER_1_5">Over / Under 1.5 Goals</option>
                  <option value="DOUBLE_CHANCE">Double Chance (1X / 2X)</option>
                  <option value="1X2">1X2 Match Winner</option>
                  <option value="OVER_UNDER_2_5">Over / Under 2.5 Goals</option>
                  <option value="OVER_UNDER_3_5">Over / Under 3.5 Goals</option>
                  <option value="BTTS">Both Teams to Score</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  aria-label="Sort results"
                  className="py-2 px-3 min-h-[40px] sm:min-h-[38px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="profit-desc">Highest Profit</option>
                  <option value="odds-desc">Highest Odds</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>
                Showing <strong className="font-num text-slate-700 dark:text-slate-300">{visibleRecords.length}</strong> of{' '}
                <strong className="font-num text-slate-700 dark:text-slate-300">{filteredRecords.length}</strong> settled matches
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear filters</span>
                </button>
              )}
            </div>
          </section>

          {/* 6. PROGRESSIVE VERIFIED MATCH LEDGER */}
          {filteredRecords.length === 0 ? (
            <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 py-12 px-6 text-center space-y-3">
              <Info className="w-7 h-7 text-slate-400 mx-auto stroke-[1.5]" />
              <h3 className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
                No verified matches fit these filters
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Adjust your league, market, outcome, or search query to inspect completed matches from the last 90 days.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 min-h-[40px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
              {visibleRecords.map((record) => {
                const league = LEAGUE_MAP[record.leagueId];
                const isExpanded = expandedRecordIds.has(record.id);
                const isWon = record.status === 'WON';

                return (
                  <div key={record.id} className="transition-colors">
                    <button
                      type="button"
                      onClick={() => toggleExpand(record.id)}
                      className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-slate-50/90 dark:hover:bg-slate-800/35 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                    >
                      {/* Matchup, Score & Unboxed Schedule Metadata */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 flex-wrap">
                          <span className="font-medium text-slate-700 dark:text-slate-300">
                            <span aria-hidden="true" className="mr-1">{league?.flag}</span>
                            {record.leagueName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-num">{formatHistoryDate(record.date)}</span>
                          {record.verification?.sourceEventId && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                                <ShieldCheck className="w-3 h-3" />
                                <span>Verified</span>
                              </span>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-2 min-w-0 flex-wrap sm:flex-nowrap">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <TeamLogo logo={record.homeTeamLogo || '⚽'} name={record.homeTeam} className="w-5 h-5 shrink-0" />
                            <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white truncate">
                              {record.homeTeam}
                            </span>
                          </div>

                          <span className="font-num text-xs font-bold px-2 py-0.5 rounded bg-slate-900 dark:bg-slate-800 text-white shrink-0">
                            FT {record.actualScore}
                          </span>

                          <div className="flex items-center gap-1.5 min-w-0">
                            <TeamLogo logo={record.awayTeamLogo || '⚽'} name={record.awayTeam} className="w-5 h-5 shrink-0" />
                            <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white truncate">
                              {record.awayTeam}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Top Model Pick + Fair Odds */}
                      <div className="lg:w-64 shrink-0 text-left lg:text-left">
                        <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {record.selection}
                        </div>
                        <div className="font-num text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5 flex-wrap">
                          <span>{record.marketCode || record.marketLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{record.predictedProbability}% conf</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-slate-700 dark:text-slate-300">
                            @{record.fairOdds.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Outcome, Unit P&L & Expand Caret */}
                      <div className="flex items-center justify-between lg:justify-end gap-4 lg:w-44 shrink-0">
                        <div className="flex items-center gap-2">
                          {isWon ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>WON</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400">
                              <XCircle className="w-4 h-4 shrink-0" />
                              <span>LOST</span>
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span className={`font-num text-xs font-bold min-w-[54px] text-right ${
                            isWon ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                          }`}>
                            {record.profitUnits >= 0 ? `+${record.profitUnits.toFixed(2)}u` : `${record.profitUnits.toFixed(2)}u`}
                          </span>
                          <span className="text-slate-400">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </div>
                      </div>
                    </button>

                    {/* Expandable Dixon-Coles Post-Match Reflection & ESPN Trace */}
                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-4 pt-2.5 bg-slate-50/80 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800/80 text-xs space-y-2">
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                          {record.analysisNote}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 font-num">
                          {record.expectedGoals && (
                            <span>
                              Projected xG: <strong className="text-slate-700 dark:text-slate-300">{record.expectedGoals.home} – {record.expectedGoals.away}</strong>
                            </span>
                          )}
                          <span>
                            Fair Odds: <strong className="text-slate-700 dark:text-slate-300">@{record.fairOdds.toFixed(2)}</strong>
                          </span>
                          {record.verification?.sourceEventId && (
                            <span>
                              Source: {record.verification.source} (#{record.verification.sourceEventId})
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Progressive Pagination Footer */}
              {visibleCount < filteredRecords.length && (
                <div className="p-4 text-center bg-slate-50/50 dark:bg-slate-900/30">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="px-5 py-2.5 min-h-[42px] rounded-lg text-xs font-semibold bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
                  >
                    Load More Matches ({filteredRecords.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Subtle Last-Synced Attribution */}
          {syncedAt && (
            <p className="text-[11px] text-slate-400 dark:text-slate-500 text-right font-num">
              Last ESPN audit sync: {new Date(syncedAt).toLocaleString()}
            </p>
          )}
        </>
      )}
    </div>
  );
};
