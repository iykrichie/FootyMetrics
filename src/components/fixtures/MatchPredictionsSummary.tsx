/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useState, useMemo, useDeferredValue, useEffect, useRef } from 'react';
import { Fixture } from '../../types';
import { LEAGUE_MAP } from '../../data/leaguesConfig';
import {
  Calendar,
  Search,
  ShieldCheck,
  ChevronRight,
  LayoutList,
  LayoutGrid,
  ArrowUpRight,
  RotateCcw,
  ShieldAlert,
  Download,
  Check,
  X
} from 'lucide-react';
import { FixtureCard } from './FixtureCard';
import { TeamLogo } from '../common/TeamLogo';
import {
  getCurrentWeekRange,
  getWeekDaysList,
  formatRelativeDateLabel,
  SYSTEM_TODAY
} from '../../utils/dateUtils';

interface MatchPredictionsSummaryProps {
  fixtures: Fixture[];
  isLoading?: boolean;
  selectedLeagueId: string;
  onSelectLeague: (leagueId: string) => void;
  onOpenAnalysis: (fixture: Fixture) => void;
  onNavigateToHistory?: () => void;
  selectedHorizon?: string;
  onSelectHorizon?: (horizon: string) => void;
  isDataUnavailable?: boolean;
  onRetrySync?: () => void;
  auditedStrikeRate?: number | null;
  auditedSampleSize?: number;
}

function formatKickoffDateTime(dateStr: string, timeStr: string): string {
  if (!dateStr) return timeStr || '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const d = new Date(Date.UTC(year, month, day));
    const dayName = d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC'
    });
    return `${dayName} · ${timeStr}`;
  }
  return `${dateStr} · ${timeStr}`;
}

function escapeCsvText(value: string | null | undefined): string {
  if (value === null || value === undefined) return '';
  let s = String(value);
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export const MatchPredictionsSummary: React.FC<MatchPredictionsSummaryProps> = ({
  fixtures,
  isLoading = false,
  selectedLeagueId,
  onSelectLeague,
  onOpenAnalysis,
  onNavigateToHistory,
  selectedHorizon = 'all',
  onSelectHorizon,
  isDataUnavailable = false,
  onRetrySync,
  auditedStrikeRate = null,
  auditedSampleSize = 0
}) => {
  const [viewMode, setViewMode] = useState<'table' | 'grid'>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 'grid';
    }
    return 'table';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = useDeferredValue(searchQuery);
  const [confidenceFilter, setConfidenceFilter] = useState<'all' | 'today-top' | 'high' | 'medium'>('all');
  const [localHorizon, setLocalHorizon] = useState<string>(selectedHorizon || 'all');
  const [hasJustExported, setHasJustExported] = useState(false);
  const exportResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (exportResetTimerRef.current) {
        clearTimeout(exportResetTimerRef.current);
      }
    };
  }, []);

  const activeHorizon = onSelectHorizon ? selectedHorizon : localHorizon;

  const handleHorizonChange = (horizon: string) => {
    setLocalHorizon(horizon);
    if (onSelectHorizon) {
      onSelectHorizon(horizon);
    }
  };

  const activeWeek = useMemo(() => getCurrentWeekRange(), []);
  const weekDays = useMemo(() => getWeekDaysList(), []);

  // Single-pass memoized daily counts (strictly Monday through Sunday)
  const { dayWithCounts } = useMemo(() => {
    const countsByDate = new Map<string, number>();
    for (const f of fixtures) {
      if (f.kickoffDate >= activeWeek.startDate && f.kickoffDate <= activeWeek.endDate) {
        countsByDate.set(f.kickoffDate, (countsByDate.get(f.kickoffDate) || 0) + 1);
      }
    }

    return {
      dayWithCounts: weekDays.map((d) => ({
        ...d,
        count: countsByDate.get(d.dateStr) || 0
      }))
    };
  }, [fixtures, weekDays, activeWeek.startDate, activeWeek.endDate]);

  // Single-pass memoized filtering, sorting, top picks, and KPI summary
  const {
    topPredictions,
    finalFiltered,
    totalMatches,
    avgGoalsPerMatch,
    bttsLikelyCount,
    highConfCount
  } = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    const list = fixtures.filter((f) => {
      if (q) {
        const matchesSearch =
          f.homeTeam.name.toLowerCase().includes(q) ||
          f.awayTeam.name.toLowerCase().includes(q) ||
          f.venue.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      if (f.kickoffDate < activeWeek.startDate || f.kickoffDate > activeWeek.endDate) {
        return false;
      }

      if (activeHorizon === 'monday' || activeHorizon === 'd0') {
        if (f.kickoffDate !== activeWeek.startDate) return false;
      } else if (activeHorizon === 'sunday' || activeHorizon === 'd7' || activeHorizon === 'd7_exact') {
        if (f.kickoffDate !== activeWeek.endDate) return false;
      } else if (activeHorizon === 'today') {
        if (f.kickoffDate !== SYSTEM_TODAY) return false;
      } else if (activeHorizon.startsWith('day_')) {
        const targetOffset = parseInt(activeHorizon.replace('day_', ''), 10);
        const targetDay = weekDays.find((d) => d.offset === targetOffset);
        if (targetDay && f.kickoffDate !== targetDay.dateStr) return false;
      } else if (/^\d{4}-\d{2}-\d{2}$/.test(activeHorizon)) {
        if (f.kickoffDate !== activeHorizon) return false;
      }

      if (confidenceFilter === 'high') return f.metrics.confidenceScore >= 75;
      if (confidenceFilter === 'medium') return f.metrics.confidenceScore < 75;
      return true;
    });

    list.sort((a, b) => a.kickoffDate.localeCompare(b.kickoffDate) || a.kickoffTime.localeCompare(b.kickoffTime));

    const sourceForTop = list.length > 0 ? list : fixtures;
    const topPicks = [...sourceForTop]
      .sort((a, b) => b.metrics.confidenceScore - a.metrics.confidenceScore)
      .slice(0, 3);

    const topIds = new Set(topPicks.map((t) => t.id));
    const finalList = confidenceFilter === 'today-top'
      ? list.filter((f) => topIds.has(f.id))
      : list;

    let totalGoals = 0;
    let bttsLikely = 0;
    let highConf = 0;

    for (const f of finalList) {
      totalGoals += f.metrics.homeExpectedGoals + f.metrics.awayExpectedGoals;
      if (f.metrics.bttsProb >= 50) bttsLikely += 1;
      if (f.metrics.confidenceScore >= 75) highConf += 1;
    }

    const count = finalList.length;

    return {
      topPredictions: topPicks,
      finalFiltered: finalList,
      totalMatches: count,
      avgGoalsPerMatch: count > 0 ? (totalGoals / count).toFixed(2) : '0.00',
      bttsLikelyCount: bttsLikely,
      highConfCount: highConf
    };
  }, [fixtures, deferredSearch, activeWeek.startDate, activeWeek.endDate, activeHorizon, weekDays, confidenceFilter]);

  const resetAllFilters = () => {
    handleHorizonChange('all');
    setSearchQuery('');
    setConfidenceFilter('all');
    onSelectLeague('all');
  };

  const hasActiveFilters = activeHorizon !== 'all' || searchQuery.trim() !== '' || confidenceFilter !== 'all';

  const handleExportCSV = () => {
    if (finalFiltered.length === 0) return;

    const headers = [
      'Date',
      'Kickoff Time',
      'League',
      'Home Team',
      'Away Team',
      'Venue',
      'Home Win Prob (%)',
      'Draw Prob (%)',
      'Away Win Prob (%)',
      'Home xG',
      'Away xG',
      '1X Prob (%)',
      '2X Prob (%)',
      '12 Prob (%)',
      'BTTS Yes (%)',
      'Over 1.5 (%)',
      'Over 2.5 (%)',
      'Over 3.5 (%)',
      'Top Model Pick',
      'Market Code',
      'Confidence (%)',
      'Fair Odds',
      'Risk Tier',
      'Market Provider',
      'Market Home Odds',
      'Market Draw Odds',
      'Market Away Odds',
      'Best Value Edge',
      'Best EV (%)',
      'Quarter Kelly (%)',
      'Model Version',
      'ESPN Event ID'
    ];

    const rows = finalFiltered.map((fixture) => {
      const leagueName = LEAGUE_MAP[fixture.leagueId]?.name || fixture.leagueId;
      const { metrics, marketOdds } = fixture;
      const dm = metrics.detailedMarkets;
      const bestBet = dm?.bestRecommendedBet;
      const bestEdge = metrics.valueOpportunities?.length
        ? [...metrics.valueOpportunities].sort((a, b) => b.expectedValuePct - a.expectedValuePct)[0]
        : undefined;

      return [
        escapeCsvText(fixture.kickoffDate),
        escapeCsvText(fixture.kickoffTime),
        escapeCsvText(leagueName),
        escapeCsvText(fixture.homeTeam.name),
        escapeCsvText(fixture.awayTeam.name),
        escapeCsvText(fixture.venue || ''),
        metrics.homeWinProb,
        metrics.drawProb,
        metrics.awayWinProb,
        metrics.homeExpectedGoals.toFixed(2),
        metrics.awayExpectedGoals.toFixed(2),
        dm?.doubleChance.homeOrDraw1X.probability ?? '',
        dm?.doubleChance.awayOrDraw2X.probability ?? '',
        dm?.doubleChance.noDraw12.probability ?? '',
        dm?.bothTeamsToScore.ggYes.probability ?? metrics.bttsProb,
        dm?.goalTotals.over1_5.probability ?? metrics.over1_5Prob,
        dm?.goalTotals.over2_5.probability ?? metrics.over2_5Prob,
        dm?.goalTotals.over3_5.probability ?? metrics.over3_5Prob,
        escapeCsvText(bestBet?.selection ?? ''),
        escapeCsvText(bestBet?.marketCode ?? ''),
        bestBet?.confidenceScore ?? metrics.confidenceScore,
        bestBet?.fairOdds != null ? bestBet.fairOdds.toFixed(2) : '',
        escapeCsvText(bestBet?.riskTier ?? ''),
        escapeCsvText(marketOdds?.provider ?? ''),
        marketOdds?.homeDecimalOdds != null ? marketOdds.homeDecimalOdds.toFixed(2) : '',
        marketOdds?.drawDecimalOdds != null ? marketOdds.drawDecimalOdds.toFixed(2) : '',
        marketOdds?.awayDecimalOdds != null ? marketOdds.awayDecimalOdds.toFixed(2) : '',
        escapeCsvText(bestEdge ? `${bestEdge.marketCode}: ${bestEdge.selection}` : ''),
        bestEdge ? bestEdge.expectedValuePct.toFixed(1) : '',
        bestEdge ? bestEdge.quarterKellyPct.toFixed(2) : '',
        escapeCsvText(metrics.modelMeta?.modelVersion ?? ''),
        escapeCsvText(fixture.verification?.sourceEventId ?? '')
      ];
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const leagueSuffix = selectedLeagueId && selectedLeagueId !== 'all' ? `_${selectedLeagueId}` : '';
    const filterSuffix = hasActiveFilters ? '_filtered' : '';
    link.href = url;
    link.download = `FootyMetrics_Weekly_Predictions${leagueSuffix}_${activeWeek.startDate}_to_${activeWeek.endDate}${filterSuffix}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setHasJustExported(true);
    if (exportResetTimerRef.current) {
      clearTimeout(exportResetTimerRef.current);
    }
    exportResetTimerRef.current = setTimeout(() => setHasJustExported(false), 2000);
  };

  return (
    <div className="space-y-5">

      {/* 1. COMPACT 4-COLUMN KPI SUMMARY STRIP */}
      <section aria-label="Matchday summary metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-[#111827] px-4 py-3 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Matches in Slate</p>
          <div className="flex items-baseline justify-between gap-2 mt-0.5">
            <p className="font-num text-xl font-bold text-slate-900 dark:text-white">{totalMatches}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">Mon–Sun · {activeWeek.shortRange}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111827] px-4 py-3 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Projected Goals / Match</p>
          <div className="flex items-baseline justify-between gap-2 mt-0.5">
            <p className="font-num text-xl font-bold text-slate-900 dark:text-white">{avgGoalsPerMatch}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">mean xG</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111827] px-4 py-3 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">High-Confidence (75%+)</p>
          <div className="flex items-baseline justify-between gap-2 mt-0.5">
            <p className="font-num text-xl font-bold text-emerald-700 dark:text-emerald-400">{highConfCount}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              <span className="font-num">{bttsLikelyCount}</span> BTTS
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#111827] px-4 py-3 rounded-xl border border-slate-200/90 dark:border-slate-800/90 flex flex-col justify-between">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Audited 90-Day Record</p>
          <div className="flex items-baseline justify-between gap-2 mt-0.5">
            <p className="font-num text-xl font-bold text-slate-900 dark:text-white">
              {typeof auditedStrikeRate === 'number' && auditedSampleSize > 0
                ? `${auditedStrikeRate}%`
                : 'Live'}
            </p>
            {onNavigateToHistory && (
              <button
                type="button"
                onClick={onNavigateToHistory}
                className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
              >
                <span>{auditedSampleSize > 0 ? `${auditedSampleSize} games` : 'Ledger'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. TOP 3 HIGH-CONFIDENCE OUTLOOK (Compact Single-Elevation Strip) */}
      {topPredictions.length > 0 && (
        <section aria-label="Top high-confidence matches" className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2 min-w-0">
              <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white whitespace-nowrap">
                Top High-Confidence Outlook
              </h2>
              <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 truncate">
                · {activeWeek.subtitle}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setConfidenceFilter((prev) => (prev === 'today-top' ? 'all' : 'today-top'))}
              className={`px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                confidenceFilter === 'today-top'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {confidenceFilter === 'today-top' ? 'Top 3 Active' : 'Filter to Top 3'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {topPredictions.map((fixture) => {
              const league = LEAGUE_MAP[fixture.leagueId];
              const isHomeFavorite = fixture.metrics.homeWinProb >= fixture.metrics.awayWinProb;
              const bestSelection = fixture.metrics.detailedMarkets?.bestRecommendedBet?.selection
                || (isHomeFavorite ? `${fixture.homeTeam.shortName} Win` : `${fixture.awayTeam.shortName} Win`);
              const bestProb = fixture.metrics.detailedMarkets?.bestRecommendedBet?.confidenceScore
                || Math.max(fixture.metrics.homeWinProb, fixture.metrics.awayWinProb);

              return (
                <button
                  key={fixture.id}
                  type="button"
                  onClick={() => onOpenAnalysis(fixture)}
                  className="text-left bg-white dark:bg-[#111827] px-4 py-3 rounded-xl border border-slate-200/90 dark:border-slate-800/90 hover:border-emerald-500/70 dark:hover:border-emerald-500/60 transition-colors flex flex-col justify-between gap-2.5 group"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 w-full">
                    <span className="truncate font-medium text-slate-700 dark:text-slate-300">
                      <span aria-hidden="true" className="mr-1">{league?.flag}</span>
                      {league?.name}
                    </span>
                    <span className="font-num whitespace-nowrap shrink-0">
                      {formatKickoffDateTime(fixture.kickoffDate, fixture.kickoffTime)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <TeamLogo logo={fixture.homeTeam.logo} name={fixture.homeTeam.name} className="w-5 h-5 shrink-0" />
                      <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white truncate">
                        {fixture.homeTeam.shortName || fixture.homeTeam.name}
                      </span>
                    </div>
                    <span className="font-num text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {fixture.metrics.homeExpectedGoals}–{fixture.metrics.awayExpectedGoals} xG
                    </span>
                    <div className="flex items-center gap-1.5 justify-end min-w-0">
                      <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white truncate text-right">
                        {fixture.awayTeam.shortName || fixture.awayTeam.name}
                      </span>
                      <TeamLogo logo={fixture.awayTeam.logo} name={fixture.awayTeam.name} className="w-5 h-5 shrink-0" />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 w-full">
                    <div className="text-xs min-w-0 truncate">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">{bestSelection}</span>
                      <span className="text-slate-400 dark:text-slate-500"> · </span>
                      <span className="font-num font-medium text-slate-600 dark:text-slate-300">{bestProb}%</span>
                    </div>
                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 whitespace-nowrap shrink-0">
                      <span>Report</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. WEEKLY DAY FILTER STRIP + SEARCH & VIEW CONTROLS */}
      <section aria-label="Schedule controls" className="space-y-3">
        {/* Symmetrical 8-Column Single-Week Strip: All Week + Monday through Sunday (7 Days) */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 -mx-1 px-1 sm:grid sm:grid-cols-4 lg:grid-cols-8">
          <button
            type="button"
            onClick={() => handleHorizonChange('all')}
            className={`px-2.5 py-2 min-h-[48px] min-w-[84px] sm:min-w-0 rounded-lg border text-center transition-colors flex flex-col items-center justify-center shrink-0 ${
              activeHorizon === 'all'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <span className="text-[11px] font-semibold leading-tight">All Week</span>
            <span className={`font-num text-[11px] mt-0.5 ${activeHorizon === 'all' ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'}`}>
              {fixtures.length}
            </span>
          </button>

          {dayWithCounts.map((day) => {
            const isSelected =
              activeHorizon === day.dateStr ||
              activeHorizon === day.key ||
              (day.isMonday && (activeHorizon === 'monday' || activeHorizon === 'd0')) ||
              (day.isSunday && (activeHorizon === 'sunday' || activeHorizon === 'd7' || activeHorizon === 'd7_exact')) ||
              (day.isToday && activeHorizon === 'today');

            return (
              <button
                key={day.key}
                type="button"
                onClick={() => handleHorizonChange(isSelected ? 'all' : day.dateStr)}
                title={day.fullLabel}
                className={`px-2.5 py-2 min-h-[48px] min-w-[84px] sm:min-w-0 rounded-lg border text-center transition-colors flex flex-col items-center justify-center shrink-0 ${
                  isSelected
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white'
                    : day.isToday
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/80 text-slate-900 dark:text-white hover:border-emerald-400'
                    : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span className="text-[11px] font-semibold leading-tight whitespace-nowrap inline-flex items-center gap-1">
                  {day.isToday && !isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  )}
                  <span>{day.shortDay} {day.formattedDate}</span>
                </span>
                <span className={`font-num text-[11px] mt-0.5 ${
                  isSelected
                    ? 'text-slate-300 dark:text-slate-600'
                    : day.count > 0
                    ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                    : 'text-slate-400 dark:text-slate-500'
                }`}>
                  {day.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search, Confidence Select & Table/Cards Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Verified Fixtures
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              <span aria-hidden="true">· </span>
              <span className="font-num font-medium text-slate-700 dark:text-slate-300">{finalFiltered.length}</span> shown
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline ml-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear filters</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            {/* Search Input */}
            <div className="relative flex-1 sm:flex-initial min-w-[190px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search club or stadium..."
                aria-label="Search club or stadium"
                className="w-full sm:w-56 pl-9 pr-3 py-2 min-h-[42px] sm:min-h-[38px] text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Confidence Filter */}
            <select
              value={confidenceFilter}
              onChange={(e) => setConfidenceFilter(e.target.value as 'all' | 'today-top' | 'high' | 'medium')}
              aria-label="Filter by model confidence"
              className="py-2 px-3 min-h-[42px] sm:min-h-[38px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 focus:border-emerald-500 focus:outline-none"
            >
              <option value="all">All Confidence</option>
              <option value="today-top">Top 3 Picks</option>
              <option value="high">High (75%+)</option>
              <option value="medium">Standard (&lt;75%)</option>
            </select>

            {/* View Toggle (Available on Tablet & Desktop md+) */}
            <div
              role="group"
              aria-label="Display layout"
              className="hidden md:inline-flex items-center bg-slate-100 dark:bg-slate-800/80 p-1 rounded-lg border border-slate-200/70 dark:border-slate-700/70 shrink-0"
            >
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 min-h-[30px] rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                  viewMode === 'table'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 min-h-[30px] rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
            </div>

            {/* Export Weekly Predictions CSV */}
            <button
              type="button"
              onClick={handleExportCSV}
              disabled={finalFiltered.length === 0}
              title={
                finalFiltered.length > 0
                  ? `Export ${finalFiltered.length} weekly predicted fixture${finalFiltered.length === 1 ? '' : 's'} as CSV`
                  : 'No predicted fixtures to export'
              }
              aria-label={`Export ${finalFiltered.length} weekly predicted fixtures as CSV`}
              className={`px-3.5 py-2 min-h-[42px] sm:min-h-[38px] rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${
                hasJustExported
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                  : 'bg-white dark:bg-[#111827] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800'
              }`}
            >
              {hasJustExported ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Exported</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 4. LOADING / EMPTY / POPULATED FIXTURE VIEWS */}
      {isLoading && fixtures.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 divide-y divide-slate-100 dark:divide-slate-800 animate-pulse">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="p-4 flex items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="h-3.5 w-44 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-4 w-64 bg-slate-100 dark:bg-slate-800/70 rounded" />
              </div>
              <div className="hidden sm:block h-4 w-32 bg-slate-100 dark:bg-slate-800/70 rounded" />
              <div className="h-9 w-24 bg-slate-200 dark:bg-slate-800 rounded-lg" />
            </div>
          ))}
        </div>
      ) : finalFiltered.length === 0 ? (
        fixtures.length === 0 || isDataUnavailable ? (
          <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 py-14 px-6 text-center space-y-3">
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto border border-amber-200 dark:border-amber-800/60">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Fixture data unavailable
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Every fixture displayed must come from the verified ESPN football schedule. Matches are never fabricated or estimated when upstream data is unavailable.
            </p>
            {onRetrySync && (
              <button
                type="button"
                onClick={onRetrySync}
                className="mt-2 px-4 py-2.5 min-h-[42px] bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-xs inline-flex items-center gap-2 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry Verification</span>
              </button>
            )}
          </div>
        ) : (
          <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 py-12 px-6 text-center space-y-3">
            <Calendar className="w-7 h-7 text-slate-400 mx-auto stroke-[1.5]" />
            <h3 className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
              No verified fixtures match these filters
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              No verified matches fit these filters within the active Monday–Sunday matchweek ({activeWeek.shortRange}).
            </p>
            <div className="flex items-center justify-center gap-2.5 flex-wrap pt-1">
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2 min-h-[40px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        )
      ) : (
        <>
          {/* ZERO-OVERFLOW PROPORTIONAL DATA TABLE (Tablet & Desktop md+, Fits 100% Width Without Scrollbars) */}
          {viewMode === 'table' && (
            <div className="hidden md:block bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90">
              <table className="w-full table-fixed text-xs text-left border-collapse">
                <thead className="sticky top-14 sm:top-15 z-10 bg-slate-50/95 dark:bg-[#0F1623]/95 backdrop-blur-xs text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200/90 dark:border-slate-800">
                  <tr>
                    <th className="py-2.5 pl-4 pr-2 w-[31%] rounded-tl-xl">Match &amp; Schedule</th>
                    <th className="py-2.5 px-2 w-[20%] text-center">1X2 &amp; Proj. xG</th>
                    <th className="py-2.5 px-2 w-[21%] text-center">Key Markets</th>
                    <th className="py-2.5 px-2 w-[18%]">Top Model Pick</th>
                    <th className="py-2.5 pl-2 pr-4 w-[10%] text-right rounded-tr-xl">Analysis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {finalFiltered.map((fixture) => {
                    const league = LEAGUE_MAP[fixture.leagueId];
                    const { metrics } = fixture;
                    const rel = formatRelativeDateLabel(fixture.kickoffDate);
                    const bestBet = metrics.detailedMarkets?.bestRecommendedBet;

                    return (
                      <tr
                        key={fixture.id}
                        onClick={() => onOpenAnalysis(fixture)}
                        className="hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors cursor-pointer group"
                      >
                        {/* Col 1: Matchup + Unboxed Competition & Kickoff Subline */}
                        <td className="py-3 pl-4 pr-2 align-middle">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <TeamLogo logo={fixture.homeTeam.logo} name={fixture.homeTeam.name} className="w-5 h-5 shrink-0" />
                            <span className="font-semibold text-slate-900 dark:text-white truncate">
                              {fixture.homeTeam.shortName || fixture.homeTeam.name}
                            </span>
                            <span className="text-slate-400 text-[11px] shrink-0">vs</span>
                            <TeamLogo logo={fixture.awayTeam.logo} name={fixture.awayTeam.name} className="w-5 h-5 shrink-0" />
                            <span className="font-semibold text-slate-900 dark:text-white truncate">
                              {fixture.awayTeam.shortName || fixture.awayTeam.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mt-1 min-w-0">
                            <span aria-hidden="true" className="shrink-0">{league?.flag}</span>
                            <span className="truncate">{league?.name}</span>
                            <span aria-hidden="true" className="shrink-0">·</span>
                            <span className="font-num whitespace-nowrap shrink-0">
                              {formatKickoffDateTime(fixture.kickoffDate, fixture.kickoffTime)} · {rel.dayBadge}
                            </span>
                            {fixture.verification?.isVerified && (
                              <span
                                className="inline-flex text-emerald-600 dark:text-emerald-400 shrink-0"
                                title={`Verified via ${fixture.verification.source} (#${fixture.verification.sourceEventId})`}
                              >
                                <ShieldCheck className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Col 2: 1X2 Probabilities + Bar + Expected Goals */}
                        <td className="py-3 px-2 align-middle">
                          <div className="max-w-[168px] mx-auto space-y-1">
                            <div className="font-num flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{metrics.homeWinProb}%</span>
                              <span className="text-slate-500 dark:text-slate-400">{metrics.drawProb}%</span>
                              <span className="font-semibold text-sky-700 dark:text-sky-400">{metrics.awayWinProb}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                              <div className="bg-emerald-600 dark:bg-emerald-500" style={{ width: `${metrics.homeWinProb}%` }} />
                              <div className="bg-slate-300 dark:bg-slate-600" style={{ width: `${metrics.drawProb}%` }} />
                              <div className="bg-sky-600 dark:bg-sky-500" style={{ width: `${metrics.awayWinProb}%` }} />
                            </div>
                            <div className="font-num text-[11px] text-center text-slate-600 dark:text-slate-300">
                              xG <span className="font-semibold text-slate-900 dark:text-white">{metrics.homeExpectedGoals} – {metrics.awayExpectedGoals}</span>
                            </div>
                          </div>
                        </td>

                        {/* Col 3: Key Markets (2 Compact Tabular Lines — Never Overflows) */}
                        <td className="py-3 px-2 align-middle text-center">
                          {metrics.detailedMarkets ? (
                            <div className="font-num text-[11px] leading-relaxed space-y-0.5">
                              <div className="flex items-center justify-center gap-2.5 text-slate-700 dark:text-slate-200 whitespace-nowrap">
                                <span>
                                  <span className="text-slate-400 dark:text-slate-500">1X </span>
                                  <strong className="font-semibold">{metrics.detailedMarkets.doubleChance.homeOrDraw1X.probability}%</strong>
                                </span>
                                <span className="text-slate-300 dark:text-slate-700">·</span>
                                <span>
                                  <span className="text-slate-400 dark:text-slate-500">2X </span>
                                  <strong className="font-semibold">{metrics.detailedMarkets.doubleChance.awayOrDraw2X.probability}%</strong>
                                </span>
                              </div>
                              <div className="flex items-center justify-center gap-2.5 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                                <span>
                                  <span className="text-slate-400 dark:text-slate-500">GG </span>
                                  <strong className="font-semibold">{metrics.detailedMarkets.bothTeamsToScore.ggYes.probability}%</strong>
                                </span>
                                <span className="text-slate-300 dark:text-slate-700">·</span>
                                <span>
                                  <span className="text-slate-400 dark:text-slate-500">O2.5 </span>
                                  <strong className="font-semibold">{metrics.detailedMarkets.goalTotals.over2_5.probability}%</strong>
                                </span>
                              </div>
                            </div>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>

                        {/* Col 4: Top Model Pick */}
                        <td className="py-3 px-2 align-middle">
                          {bestBet ? (
                            <div className="min-w-0">
                              <div className="font-semibold text-slate-900 dark:text-white truncate" title={bestBet.selection}>
                                {bestBet.selection}
                              </div>
                              <div className="font-num text-[11px] text-emerald-700 dark:text-emerald-400 truncate mt-0.5">
                                {bestBet.marketCode} · {bestBet.confidenceScore}% conf
                              </div>
                            </div>
                          ) : (
                            <span className="font-num text-slate-600 dark:text-slate-300">
                              {metrics.confidenceScore}% conf
                            </span>
                          )}
                        </td>

                        {/* Col 5: Clean Right-Aligned Action */}
                        <td className="py-3 pl-2 pr-4 align-middle text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenAnalysis(fixture);
                            }}
                            className="inline-flex items-center gap-0.5 px-3 py-1.5 min-h-[34px] rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs whitespace-nowrap transition-colors"
                          >
                            <span>View</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* RESPONSIVE CARDS GRID (Always used on Mobile < md, and on Tablet/Desktop when Cards mode is selected) */}
          <div className={`${viewMode === 'table' ? 'grid md:hidden' : 'grid'} grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4`}>
            {finalFiltered.map((fixture) => (
              <FixtureCard
                key={fixture.id}
                fixture={fixture}
                onOpenAnalysis={onOpenAnalysis}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
