/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useState, useMemo, useDeferredValue } from 'react';
import { League, Team } from '../../types';
import { Search } from 'lucide-react';
import { TeamLogo } from '../common/TeamLogo';

interface LeagueStandingsTableProps {
  leagues: League[];
  selectedLeagueId: string;
  onSelectLeague: (leagueId: string) => void;
  teams: Team[];
}

export const LeagueStandingsTable: React.FC<LeagueStandingsTableProps> = ({
  leagues,
  selectedLeagueId,
  teams
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredQuery = useDeferredValue(searchQuery);

  const currentLeague = leagues.find((l) => l.id === selectedLeagueId) || leagues[0];

  const filteredTeams = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return teams
      .filter((t) => t.leagueId === currentLeague.id)
      .filter((t) => (!q ? true : t.name.toLowerCase().includes(q)))
      .sort((a, b) => a.leaguePosition - b.leaguePosition);
  }, [teams, currentLeague.id, deferredQuery]);

  return (
    <div className="space-y-4">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#111827] p-4 sm:p-5 rounded-xl border border-slate-200/90 dark:border-slate-800/90">
        <div className="flex items-center gap-3 min-w-0">
          <span aria-hidden="true" className="text-2xl shrink-0">{currentLeague.flag}</span>
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white truncate">
              {currentLeague.name} Standings
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              <span>Season {currentLeague.season}</span>
              <span aria-hidden="true"> · </span>
              <span>Avg <span className="font-num font-medium text-slate-700 dark:text-slate-300">{currentLeague.averageGoals}</span> goals/game</span>
              <span aria-hidden="true"> · </span>
              <span className="font-num">{currentLeague.teamCount}</span> clubs
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter club..."
            aria-label="Filter club in standings"
            className="w-full pl-9 pr-3 py-2 min-h-[42px] sm:min-h-[38px] text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Responsive Standings Data Table (Sticky Club Column on Mobile) */}
      <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200/90 dark:border-slate-800/90 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead className="bg-slate-50/90 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200/90 dark:border-slate-800">
              <tr>
                <th className="py-3 px-3 sm:px-4 w-12 text-center">#</th>
                <th className="py-3 px-3 sm:px-4 sticky left-0 bg-slate-50 dark:bg-slate-900 z-10 min-w-[160px]">Club</th>
                <th className="py-3 px-3 text-right">MP</th>
                <th className="py-3 px-3 text-right">W</th>
                <th className="py-3 px-3 text-right">D</th>
                <th className="py-3 px-3 text-right">L</th>
                <th className="py-3 px-3 text-right">GF</th>
                <th className="py-3 px-3 text-right">GA</th>
                <th className="py-3 px-3 text-right">GD</th>
                <th className="py-3 px-3 text-right whitespace-nowrap">xG / xGA</th>
                <th className="py-3 px-3 text-center whitespace-nowrap">Last 5</th>
                <th className="py-3 px-4 text-right font-semibold text-slate-900 dark:text-white">PTS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredTeams.map((team) => {
                const gd = team.goalsScored - team.goalsConceded;
                const isUCL = team.leaguePosition <= 4;
                const isRelegation = team.leaguePosition >= currentLeague.teamCount - 2;

                return (
                  <tr
                    key={team.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-3 sm:px-4 text-center font-num">
                      <span
                        className={`inline-block w-6 text-center font-semibold ${
                          isUCL
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : isRelegation
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {team.leaguePosition}
                      </span>
                    </td>

                    <td className="py-3 px-3 sm:px-4 sticky left-0 bg-white dark:bg-[#111827] font-semibold text-slate-900 dark:text-white">
                      <div className="flex items-center gap-2.5 whitespace-nowrap">
                        <TeamLogo logo={team.logo} name={team.name} className="w-5 h-5 shrink-0" />
                        <span className="truncate max-w-[150px] sm:max-w-none">{team.name}</span>
                      </div>
                    </td>

                    <td className="py-3 px-3 text-right font-num text-slate-600 dark:text-slate-300">{team.played}</td>
                    <td className="py-3 px-3 text-right font-num text-slate-600 dark:text-slate-300">{team.won}</td>
                    <td className="py-3 px-3 text-right font-num text-slate-600 dark:text-slate-300">{team.drawn}</td>
                    <td className="py-3 px-3 text-right font-num text-slate-600 dark:text-slate-300">{team.lost}</td>
                    <td className="py-3 px-3 text-right font-num text-slate-600 dark:text-slate-300">{team.goalsScored}</td>
                    <td className="py-3 px-3 text-right font-num text-slate-600 dark:text-slate-300">{team.goalsConceded}</td>
                    <td className="py-3 px-3 text-right font-num font-semibold">
                      <span className={gd > 0 ? 'text-emerald-700 dark:text-emerald-400' : gd < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500'}>
                        {gd > 0 ? `+${gd}` : gd}
                      </span>
                    </td>

                    <td className="py-3 px-3 text-right font-num text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {team.xG} / {team.xGA}
                    </td>

                    <td className="py-3 px-3">
                      <div className="flex items-center justify-center gap-1">
                        {team.formLast5.map((f, i) => (
                          <span
                            key={i}
                            className={`font-num w-4 h-4 rounded-sm flex items-center justify-center text-[10px] font-semibold ${
                              f.result === 'W'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                                : f.result === 'D'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300'
                            }`}
                          >
                            {f.result}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right font-num text-sm font-bold text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-900/40">
                      {team.points}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
