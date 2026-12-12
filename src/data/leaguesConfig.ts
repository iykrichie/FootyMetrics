/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import { League, LeagueId } from '../types';

/**
 * Lightweight standalone Top 7 European leagues metadata.
 * Kept separate from teamsData.ts / mockDatabase.ts so frontend components
 * never pull ~185KB of static team datasets into the initial client bundle.
 */
export const LEAGUES: League[] = [
  {
    id: 'epl',
    name: 'Premier League',
    code: 'EPL',
    country: 'England',
    flag: '🇬🇧',
    badge: '🏆',
    teamCount: 20,
    matchesAnalyzed: 380,
    averageGoals: 2.84,
    season: '2025/2026'
  },
  {
    id: 'laliga',
    name: 'La Liga EA Sports',
    code: 'LIGA',
    country: 'Spain',
    flag: '🇪🇸',
    badge: '⚽',
    teamCount: 20,
    matchesAnalyzed: 380,
    averageGoals: 2.62,
    season: '2025/2026'
  },
  {
    id: 'bundesliga',
    name: 'Bundesliga',
    code: 'BL',
    country: 'Germany',
    flag: '🇩🇪',
    badge: '🛡️',
    teamCount: 18,
    matchesAnalyzed: 306,
    averageGoals: 3.12,
    season: '2025/2026'
  },
  {
    id: 'seriea',
    name: 'Serie A Enilive',
    code: 'SA',
    country: 'Italy',
    flag: '🇮🇹',
    badge: '🇮🇹',
    teamCount: 20,
    matchesAnalyzed: 380,
    averageGoals: 2.58,
    season: '2025/2026'
  },
  {
    id: 'ligue1',
    name: "Ligue 1 McDonald's",
    code: 'L1',
    country: 'France',
    flag: '🇫🇷',
    badge: '🐓',
    teamCount: 18,
    matchesAnalyzed: 306,
    averageGoals: 2.71,
    season: '2025/2026'
  },
  {
    id: 'eredivisie',
    name: 'Eredivisie',
    code: 'ERE',
    country: 'Netherlands',
    flag: '🇳🇱',
    badge: '🦁',
    teamCount: 18,
    matchesAnalyzed: 306,
    averageGoals: 3.15,
    season: '2025/2026'
  },
  {
    id: 'ligaportugal',
    name: 'Liga Portugal Betclic',
    code: 'LP',
    country: 'Portugal',
    flag: '🇵🇹',
    badge: '🛡️',
    teamCount: 18,
    matchesAnalyzed: 306,
    averageGoals: 2.78,
    season: '2025/2026'
  }
];

/** O(1) League lookup map by LeagueId */
export const LEAGUE_MAP: Record<LeagueId, League> = LEAGUES.reduce(
  (acc, league) => {
    acc[league.id] = league;
    return acc;
  },
  {} as Record<LeagueId, League>
);
