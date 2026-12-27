/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React from 'react';
import { Fixture } from '../../types';
import { LEAGUE_MAP } from '../../data/leaguesConfig';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { TeamLogo } from '../common/TeamLogo';
import { formatRelativeDateLabel } from '../../utils/dateUtils';

interface FixtureCardProps {
  fixture: Fixture;
  onOpenAnalysis: (fixture: Fixture) => void;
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

export const FixtureCard: React.FC<FixtureCardProps> = React.memo(({ fixture, onOpenAnalysis }) => {
  const league = LEAGUE_MAP[fixture.leagueId];
  const { metrics } = fixture;
  const relativeDate = formatRelativeDateLabel(fixture.kickoffDate);
  const bestBet = metrics.detailedMarkets?.bestRecommendedBet;

  return (
    <article className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between overflow-hidden">
      <div className="p-4 sm:p-5 space-y-4">

        {/* 1. Clean Unboxed Metadata Header (Zero-Pill Discipline) */}
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span aria-hidden="true" className="shrink-0">{league?.flag}</span>
            <span className="font-medium text-slate-700 dark:text-slate-300 truncate">{league?.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-num whitespace-nowrap">{formatKickoffDateTime(fixture.kickoffDate, fixture.kickoffTime)}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {fixture.verification?.isVerified && (
              <span
                className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium cursor-help"
                title={`Verified via ${fixture.verification.source} (#${fixture.verification.sourceEventId})`}
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline text-[11px]">Verified</span>
              </span>
            )}
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
            <span className="font-num text-[11px] font-medium text-slate-600 dark:text-slate-300">
              {relativeDate.dayBadge}
            </span>
          </div>
        </div>

        {/* 2. Teams Matchup & Projected xG */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-1">
          {/* Home Team */}
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <TeamLogo logo={fixture.homeTeam.logo} name={fixture.homeTeam.name} className="w-8 h-8 shrink-0" />
              <div className="min-w-0">
                <h3 className="font-heading font-semibold text-sm sm:text-[15px] text-slate-900 dark:text-white leading-snug truncate">
                  {fixture.homeTeam.name}
                </h3>
                <p className="font-num text-[11px] text-slate-500 dark:text-slate-400">
                  #{fixture.homeTeam.leaguePosition} · {fixture.homeTeam.points} pts
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1" aria-label="Home last 5 form">
              {fixture.homeTeam.formLast5.map((item, idx) => (
                <span
                  key={idx}
                  title={`${item.result} vs ${item.opponent} (${item.score})`}
                  className={`font-num w-4 h-4 rounded-sm flex items-center justify-center text-[10px] font-semibold ${
                    item.result === 'W'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                      : item.result === 'D'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300'
                  }`}
                >
                  {item.result}
                </span>
              ))}
            </div>
          </div>

          {/* Center Projected xG */}
          <div className="text-center px-1.5">
            <div className="font-num text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
              {metrics.homeExpectedGoals} – {metrics.awayExpectedGoals}
            </div>
            <div className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              proj. xG
            </div>
          </div>

          {/* Away Team */}
          <div className="min-w-0 space-y-1.5 text-right">
            <div className="flex items-center justify-end gap-2.5 min-w-0">
              <div className="min-w-0">
                <h3 className="font-heading font-semibold text-sm sm:text-[15px] text-slate-900 dark:text-white leading-snug truncate">
                  {fixture.awayTeam.name}
                </h3>
                <p className="font-num text-[11px] text-slate-500 dark:text-slate-400">
                  #{fixture.awayTeam.leaguePosition} · {fixture.awayTeam.points} pts
                </p>
              </div>
              <TeamLogo logo={fixture.awayTeam.logo} name={fixture.awayTeam.name} className="w-8 h-8 shrink-0" />
            </div>
            <div className="flex items-center justify-end gap-1" aria-label="Away last 5 form">
              {fixture.awayTeam.formLast5.map((item, idx) => (
                <span
                  key={idx}
                  title={`${item.result} vs ${item.opponent} (${item.score})`}
                  className={`font-num w-4 h-4 rounded-sm flex items-center justify-center text-[10px] font-semibold ${
                    item.result === 'W'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                      : item.result === 'D'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300'
                  }`}
                >
                  {item.result}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Segmented 1X2 Probability Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              {fixture.homeTeam.shortName}{' '}
              <span className="font-num font-semibold text-emerald-700 dark:text-emerald-400">{metrics.homeWinProb}%</span>
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Draw <span className="font-num font-semibold text-slate-700 dark:text-slate-200">{metrics.drawProb}%</span>
            </span>
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              {fixture.awayTeam.shortName}{' '}
              <span className="font-num font-semibold text-sky-700 dark:text-sky-400">{metrics.awayWinProb}%</span>
            </span>
          </div>

          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
            <div
              className="bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
              style={{ width: `${metrics.homeWinProb}%` }}
            />
            <div
              className="bg-slate-300 dark:bg-slate-600 transition-all duration-300"
              style={{ width: `${metrics.drawProb}%` }}
            />
            <div
              className="bg-sky-600 dark:bg-sky-500 transition-all duration-300"
              style={{ width: `${metrics.awayWinProb}%` }}
            />
          </div>
        </div>

        {/* 4. Secondary Markets Row (Flat Hairline Grid, Zero Pill Clutter) */}
        {metrics.detailedMarkets && (
          <div className="grid grid-cols-4 divide-x divide-slate-200/80 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800/80 py-2.5 text-center">
            <div className="px-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">1X</span>
              <span className="font-num text-xs font-semibold text-slate-900 dark:text-slate-100">
                {metrics.detailedMarkets.doubleChance.homeOrDraw1X.probability}%
              </span>
            </div>
            <div className="px-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">2X</span>
              <span className="font-num text-xs font-semibold text-slate-900 dark:text-slate-100">
                {metrics.detailedMarkets.doubleChance.awayOrDraw2X.probability}%
              </span>
            </div>
            <div className="px-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">BTTS</span>
              <span className="font-num text-xs font-semibold text-slate-900 dark:text-slate-100">
                {metrics.detailedMarkets.bothTeamsToScore.ggYes.probability}%
              </span>
            </div>
            <div className="px-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block">O 2.5</span>
              <span className="font-num text-xs font-semibold text-slate-900 dark:text-slate-100">
                {metrics.detailedMarkets.goalTotals.over2_5.probability}%
              </span>
            </div>
          </div>
        )}

        {/* 5. Top Model Pick Summary */}
        {bestBet && (
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="min-w-0">
              <span className="text-slate-500 dark:text-slate-400">Model pick: </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {bestBet.selection}
              </span>
              <span className="text-slate-400 dark:text-slate-500"> · {bestBet.marketCode}</span>
            </div>
            <span className="font-num text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
              {bestBet.confidenceScore}% conf
            </span>
          </div>
        )}
      </div>

      {/* 6. Footer Action Row (44px Touch Target) */}
      <div className="px-4 sm:px-5 py-3 bg-slate-50/70 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
          {fixture.venue.split(',')[0]}
        </span>
        <button
          type="button"
          onClick={() => onOpenAnalysis(fixture)}
          className="inline-flex items-center gap-1 px-4 py-2 min-h-[40px] rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
        >
          <span>Analyze</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
});

FixtureCard.displayName = 'FixtureCard';
