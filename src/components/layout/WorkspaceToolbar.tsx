/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useMemo } from 'react';
import { League } from '../../types';
import { getCurrentWeekRange } from '../../utils/dateUtils';
import { Calendar, ShieldCheck } from 'lucide-react';

interface WorkspaceToolbarProps {
  leagues: League[];
  selectedLeagueId: string;
  onSelectLeague: (leagueId: string) => void;
  showWeekSummary?: boolean;
  totalFixturesCount?: number;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = React.memo(({
  leagues,
  selectedLeagueId,
  onSelectLeague,
  showWeekSummary = true,
  totalFixturesCount
}) => {
  const activeWeek = useMemo(() => getCurrentWeekRange(), []);

  return (
    <section
      aria-label="Competition and matchweek filters"
      className="mb-6 pb-5 border-b border-slate-200/80 dark:border-slate-800/80 space-y-4"
    >
      {/* Top Row: Clean Editorial Title & Active Monday–Sunday Matchweek Readout */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Weekly Match Predictions
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Verified ESPN Schedule</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Top 7 European Leagues</span>
            <span aria-hidden="true">·</span>
            <span>Dixon-Coles Bivariate Poisson</span>
            {typeof totalFixturesCount === 'number' && totalFixturesCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-num font-medium text-slate-700 dark:text-slate-300">
                  {totalFixturesCount} verified matches
                </span>
              </>
            )}
          </div>
        </div>

        {/* Single-Week Monday–Sunday Window Indicator */}
        {showWeekSummary && (
          <div
            aria-label={`Active matchweek: ${activeWeek.title}`}
            className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 self-start sm:self-auto shrink-0"
          >
            <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div className="leading-tight">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Active Matchweek · Monday – Sunday
              </p>
              <p className="font-num text-xs sm:text-sm font-semibold text-slate-900 dark:text-white mt-0.5 whitespace-nowrap">
                {activeWeek.title}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Row: Interactive League Filter Bar (Horizontally Scrollable on Mobile/Tablet) */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-1 px-1 py-0.5">
        <button
          type="button"
          onClick={() => onSelectLeague('all')}
          className={`px-3.5 py-2 min-h-[44px] sm:min-h-[36px] rounded-xl sm:rounded-lg text-xs font-medium whitespace-nowrap shrink-0 active:scale-[0.97] transition-all border ${
            selectedLeagueId === 'all'
              ? 'bg-emerald-600 text-white border-emerald-600 font-semibold'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          All Leagues
        </button>

        {leagues.map((league) => {
          const isSelected = selectedLeagueId === league.id;
          return (
            <button
              key={league.id}
              type="button"
              onClick={() => onSelectLeague(league.id)}
              className={`px-3.5 py-2 min-h-[44px] sm:min-h-[36px] rounded-xl sm:rounded-lg text-xs font-medium whitespace-nowrap shrink-0 active:scale-[0.97] transition-all border inline-flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white font-semibold'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span aria-hidden="true">{league.flag}</span>
              <span>{league.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
});

WorkspaceToolbar.displayName = 'WorkspaceToolbar';
