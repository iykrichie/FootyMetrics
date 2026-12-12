/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import { H2HSummary } from '../types';

export const REAL_H2H_DATABASE: Record<string, H2HSummary> = {
  'mun_ful': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-16",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Manchester United",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ips_liv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'ars_wol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Arsenal",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'eve_bha': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Everton",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'new_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Southampton",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'nfo_bou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 5,
        "awayGoals": 0
    }
]
  },
  'whu_avl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Aston Villa",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "West Ham United",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bre_cry': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Brentford",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'che_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Chelsea",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'lei_tot': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-19",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Leicester City",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'bha_mun': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Manchester United",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'cry_whu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "West Ham United",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ful_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Fulham",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'mci_ips': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 6
    }
]
  },
  'sou_nfo': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Southampton",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'tot_eve': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Everton",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'avl_ars': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Arsenal",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Aston Villa",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'bou_new': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'wol_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Chelsea",
        "homeGoals": 2,
        "awayGoals": 6
    },
    {
        "id": "h2h_2",
        "date": "2025-01-20",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'liv_bre': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Brentford",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ars_bha': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-04",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bre_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Southampton",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-04",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Brentford",
        "homeGoals": 0,
        "awayGoals": 5
    }
]
  },
  'eve_bou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-04",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ips_ful': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-05",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'lei_avl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Aston Villa",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-04",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'nfo_wol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-06",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'whu_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Manchester City",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-04",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "West Ham United",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'che_cry': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-04",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Chelsea",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'new_tot': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-04",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'mun_liv': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-05",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Manchester United",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'sou_mun': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Manchester United",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-16",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Southampton",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'bha_ips': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-16",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'cry_lei': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-15",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ful_whu': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "West Ham United",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-14",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Fulham",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'liv_nfo': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-14",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Liverpool",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'mci_bre': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Brentford",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-14",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Manchester City",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'avl_eve': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Everton",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-15",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Aston Villa",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bou_che': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Chelsea",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-14",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'tot_ars': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Arsenal",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-15",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'wol_new': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-15",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'whu_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Chelsea",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-03",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "West Ham United",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'avl_wol': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Aston Villa",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'ful_new': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Newcastle United",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'lei_eve': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Leicester City",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'liv_bou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'sou_ips': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Southampton",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'tot_bre': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Brentford",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'cry_mun': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Manchester United",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bha_nfo': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 7,
        "awayGoals": 0
    }
]
  },
  'mci_ars': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Arsenal",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Manchester City",
        "homeGoals": 5,
        "awayGoals": 1
    }
]
  },
  'new_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Manchester City",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Newcastle United",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'ars_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Leicester City",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Arsenal",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bre_whu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "West Ham United",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Brentford",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'che_bha': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-14",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Chelsea",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'eve_cry': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'nfo_ful': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Fulham",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'wol_liv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Liverpool",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ips_avl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Aston Villa",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'mun_tot': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Manchester United",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bou_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-30",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Southampton",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'cry_liv': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ars_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Southampton",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'bre_wol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 5,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Brentford",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lei_bou': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'mci_ful': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Fulham",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'whu_ips': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "West Ham United",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'eve_new': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Newcastle United",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Everton",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'avl_mun': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Manchester United",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Aston Villa",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'che_nfo': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Chelsea",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bha_tot': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-25",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'tot_whu': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "West Ham United",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ful_avl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Aston Villa",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ips_eve': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Everton",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'mun_bre': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Brentford",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Manchester United",
        "homeGoals": 4,
        "awayGoals": 3
    }
]
  },
  'new_bha': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'sou_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Southampton",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'bou_ars': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Arsenal",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'wol_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Manchester City",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-02",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'liv_che': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Chelsea",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Liverpool",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'nfo_cry': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-21",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-05",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lei_nfo': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-25",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'avl_bou': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Aston Villa",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bre_ips': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Brentford",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bha_wol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'mci_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Southampton",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'eve_ful': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'che_new': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Newcastle United",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Chelsea",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'cry_tot': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'whu_mun': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Manchester United",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "West Ham United",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ars_liv': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Liverpool",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Arsenal",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'new_ars': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bou_mci': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Manchester City",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-20",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'ips_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Leicester City",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'liv_bha': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-19",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Liverpool",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'nfo_whu': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "West Ham United",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'sou_eve': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Southampton",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'wol_cry': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-20",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'tot_avl': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Aston Villa",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-16",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'mun_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Chelsea",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-16",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Manchester United",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ful_bre': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-04",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Brentford",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Fulham",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'bre_bou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Brentford",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'cry_ful': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Fulham",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'whu_eve': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Everton",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "West Ham United",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'wol_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Southampton",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'bha_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Manchester City",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'liv_avl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Aston Villa",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-19",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Liverpool",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'mun_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Leicester City",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Manchester United",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'nfo_new': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 4,
        "awayGoals": 3
    }
]
  },
  'tot_ips': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'che_ars': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Chelsea",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'lei_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Chelsea",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Leicester City",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bou_bha': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-25",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ars_nfo': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-26",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Arsenal",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'avl_cry': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-25",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Aston Villa",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'eve_bre': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Brentford",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-26",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ful_wol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 1,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-25",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'mci_tot': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 0,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-26",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'sou_liv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Liverpool",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Southampton",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'ips_mun': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Manchester United",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-26",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'new_whu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-25",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "West Ham United",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-10",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Newcastle United",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bha_sou': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-29",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Southampton",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'bre_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Leicester City",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-21",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Brentford",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'cry_new': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Newcastle United",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-16",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 5,
        "awayGoals": 0
    }
]
  },
  'nfo_ips': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 2,
        "awayGoals": 4
    }
]
  },
  'wol_bou': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 2,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'whu_ars': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Arsenal",
        "homeGoals": 2,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "West Ham United",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'che_avl': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Aston Villa",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Chelsea",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'mun_eve': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Everton",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Manchester United",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'tot_ful': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'liv_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Manchester City",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ips_cry': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-03",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'lei_whu': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-03",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "West Ham United",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-27",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'eve_wol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-04",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'mci_nfo': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-04",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Manchester City",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'new_liv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-04",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Liverpool",
        "homeGoals": 3,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-26",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Newcastle United",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'sou_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-04",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Chelsea",
        "homeGoals": 1,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-02-25",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Southampton",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'ars_mun': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-04",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Manchester United",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'avl_bre': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-04",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Brentford",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Aston Villa",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ful_bha': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-05",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Fulham",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bou_tot': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-05",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'avl_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Southampton",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Aston Villa",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'bre_new': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Newcastle United",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-02",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Brentford",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'cry_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Manchester City",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 5,
        "awayGoals": 2
    }
]
  },
  'mun_nfo': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-01",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Manchester United",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ful_ars': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-01",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Fulham",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ips_bou': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-02",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'lei_bha': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'tot_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Chelsea",
        "homeGoals": 3,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-04-03",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'whu_wol': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-09",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-01",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "West Ham United",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ars_eve': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Everton",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'liv_ful': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Fulham",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Liverpool",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'new_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Leicester City",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-07",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Newcastle United",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'wol_ips': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'nfo_avl': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Aston Villa",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bha_cry': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'mci_mun': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Manchester United",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'che_bre': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Brentford",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Chelsea",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'sou_tot': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 0,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Southampton",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'bou_whu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-16",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "West Ham United",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'avl_mci': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Manchester City",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-22",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Aston Villa",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bre_nfo': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-01",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Brentford",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ips_new': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Newcastle United",
        "homeGoals": 0,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'whu_bha': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "West Ham United",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'cry_ars': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'eve_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Chelsea",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ful_sou': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Southampton",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'lei_wol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Leicester City",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'mun_bou': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Manchester United",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'tot_liv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 7.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Liverpool",
        "homeGoals": 3,
        "awayGoals": 6
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 5,
        "awayGoals": 1
    }
]
  },
  'mci_eve': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bou_cry': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 0.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'che_ful': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "Chelsea",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'new_avl': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Aston Villa",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Newcastle United",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'nfo_tot': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-21",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'sou_whu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "West Ham United",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Southampton",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'wol_mun': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Manchester United",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'liv_lei': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-26",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Leicester City",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bha_bre': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-27",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Brentford",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'ars_ips': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-27",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Arsenal",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'lei_mci': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Premier League",
        "homeTeamName": "Leicester City",
        "awayTeamName": "Manchester City",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-02",
        "competition": "Premier League",
        "homeTeamName": "Manchester City",
        "awayTeamName": "Leicester City",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'cry_sou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Premier League",
        "homeTeamName": "Crystal Palace",
        "awayTeamName": "Southampton",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-02",
        "competition": "Premier League",
        "homeTeamName": "Southampton",
        "awayTeamName": "Crystal Palace",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'eve_nfo': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Nottingham Forest",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Premier League",
        "homeTeamName": "Nottingham Forest",
        "awayTeamName": "Everton",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ful_bou': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Premier League",
        "homeTeamName": "Fulham",
        "awayTeamName": "AFC Bournemouth",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-14",
        "competition": "Premier League",
        "homeTeamName": "AFC Bournemouth",
        "awayTeamName": "Fulham",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'tot_wol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Premier League",
        "homeTeamName": "Tottenham Hotspur",
        "awayTeamName": "Wolverhampton Wanderers",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Premier League",
        "homeTeamName": "Wolverhampton Wanderers",
        "awayTeamName": "Tottenham Hotspur",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'whu_liv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Premier League",
        "homeTeamName": "West Ham United",
        "awayTeamName": "Liverpool",
        "homeGoals": 0,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "West Ham United",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'avl_bha': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-30",
        "competition": "Premier League",
        "homeTeamName": "Aston Villa",
        "awayTeamName": "Brighton & Hove Albion",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-02",
        "competition": "Premier League",
        "homeTeamName": "Brighton & Hove Albion",
        "awayTeamName": "Aston Villa",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'ips_che': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-30",
        "competition": "Premier League",
        "homeTeamName": "Ipswich Town",
        "awayTeamName": "Chelsea",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Premier League",
        "homeTeamName": "Chelsea",
        "awayTeamName": "Ipswich Town",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'mun_new': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-30",
        "competition": "Premier League",
        "homeTeamName": "Manchester United",
        "awayTeamName": "Newcastle United",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Premier League",
        "homeTeamName": "Newcastle United",
        "awayTeamName": "Manchester United",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'bre_ars': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-01",
        "competition": "Premier League",
        "homeTeamName": "Brentford",
        "awayTeamName": "Arsenal",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Premier League",
        "homeTeamName": "Arsenal",
        "awayTeamName": "Brentford",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'eve_liv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-02-12",
        "competition": "Premier League",
        "homeTeamName": "Everton",
        "awayTeamName": "Liverpool",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-02",
        "competition": "Premier League",
        "homeTeamName": "Liverpool",
        "awayTeamName": "Everton",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ath_get': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-15",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-15",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Athletic Club",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bet_gir': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-15",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Girona",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-21",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'cel_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-16",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-27",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lpa_sev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-16",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Sevilla",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-13",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'osa_leg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-07",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'val_bar': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Valencia",
        "homeGoals": 7,
        "awayGoals": 1
    }
]
  },
  'rso_ray': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'mal_rma': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-14",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'vld_esp': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-19",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-17",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'vil_atm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-19",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'cel_val': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-23",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Valencia",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'sev_vil': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-23",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'osa_mal': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-10",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bar_ath': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Athletic Club",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'get_ray': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-02",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'esp_rso': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'rma_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Real Madrid",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'leg_lpa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ala_bet': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'atm_gir': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Girona",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'vil_cel': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-26",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Villarreal",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'mal_sev': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-27",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Sevilla",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-24",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ray_bar': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-27",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-17",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ath_val': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-28",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Athletic Club",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'vld_leg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-28",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'rso_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-28",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'atm_esp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-28",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'gir_osa': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-29",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Girona",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'lpa_rma': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-29",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'bar_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 7,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'ath_atm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'esp_ray': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-04",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'leg_mal': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'val_vil': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'osa_cel': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-21",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ala_lpa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-14",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'sev_gir': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Girona",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Sevilla",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'get_rso': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Getafe",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'rma_bet': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Real Madrid",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bet_leg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-13",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'mal_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-20",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'esp_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'sev_get': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Sevilla",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'rso_rma': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Real Madrid",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'cel_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'gir_bar': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Girona",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'lpa_ath': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Athletic Club",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'atm_val': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Valencia",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'ray_osa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-16",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'mal_rso': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-17",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bet_get': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-18",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Getafe",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'leg_ath': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-19",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Athletic Club",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'ala_sev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-20",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Sevilla",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'vld_rso': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'osa_lpa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-24",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'val_gir': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Girona",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'rma_esp': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'get_leg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ath_cel': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'vil_bar': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Villarreal",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'ray_atm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-24",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'bet_mal': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-23",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'sev_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-24",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Sevilla",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'val_osa': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-24",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Valencia",
        "homeGoals": 3,
        "awayGoals": 3
    }
]
  },
  'rma_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-24",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Real Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'gir_ray': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-25",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Girona",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bar_get': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-25",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lpa_bet': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-26",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'esp_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-26",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'cel_atm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-26",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'vld_mal': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-27",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'get_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Getafe",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ray_leg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-31",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'rso_val': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Valencia",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'osa_bar': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-27",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'cel_gir': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Girona",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'ath_sev': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Sevilla",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Athletic Club",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bet_esp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'atm_rma': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'vil_lpa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-30",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'leg_val': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-04",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Valencia",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'esp_mal': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'get_osa': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'vld_ray': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-07",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'lpa_cel': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-31",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'rma_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Villarreal",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'gir_ath': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Athletic Club",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Girona",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'ala_bar': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'sev_bet': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Sevilla",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'rso_atm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'ala_vld': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-18",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ath_esp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'osa_bet': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'gir_rso': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Girona",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'cel_rma': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'mal_ray': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'atm_leg': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'vil_get': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'bar_sev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Sevilla",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'val_lpa': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-21",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Valencia",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'esp_sev': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-25",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Sevilla",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'vld_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 5,
        "awayGoals": 1
    }
]
  },
  'ray_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'lpa_gir': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Girona",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-03",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'rma_bar': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 0,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Real Madrid",
        "homeGoals": 4,
        "awayGoals": 3
    }
]
  },
  'leg_cel': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'get_val': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Getafe",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'bet_atm': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'rso_osa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'mal_ath': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-28",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Athletic Club",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ala_mal': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-01",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'osa_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'gir_leg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-24",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Girona",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'atm_lpa': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bar_esp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-15",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'sev_rso': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Sevilla",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ath_bet': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Athletic Club",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'cel_get': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-04",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ray_lpa': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-08",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-09",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'rma_osa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'vil_ala': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'leg_sev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Sevilla",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'bet_cel': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'mal_atm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'get_gir': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Girona",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-14",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'vld_ath': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 7,
        "awayGoals": 1
    }
]
  },
  'rso_bar': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'get_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-22",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Getafe",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'val_bet': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'atm_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'lpa_mal': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'gir_esp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-10",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Girona",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'cel_bar': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 4,
        "awayGoals": 3
    }
]
  },
  'osa_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Villarreal",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'sev_ray': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Sevilla",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'leg_rma': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Real Madrid",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'ath_rso': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Athletic Club",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'mal_val': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-29",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Valencia",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bar_lpa': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ala_leg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 3,
        "awayGoals": 3
    }
]
  },
  'esp_cel': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'vld_atm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 0,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-14",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'vil_gir': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Girona",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Villarreal",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'rma_get': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Getafe",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Real Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ray_ath': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'rso_bet': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'sev_osa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-02",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-24",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Sevilla",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'mal_bar': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-03",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 1,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-22",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ath_rma': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-04",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Real Madrid",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'cel_mal': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-06",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'lpa_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-28",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bet_bar': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'val_ray': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'gir_rma': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Real Madrid",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Girona",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'leg_rso': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'ath_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Villarreal",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Athletic Club",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'osa_ala': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'atm_sev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Sevilla",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'get_esp': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-09",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-18",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'vld_val': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-13",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'esp_osa': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'mal_gir': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Girona",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-05",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'sev_cel': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Sevilla",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'ray_rma': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Real Madrid",
        "homeGoals": 3,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'atm_get': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ala_ath': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'vil_bet': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'rso_lpa': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'bar_leg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'vil_ray': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-18",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Villarreal",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'esp_val': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-18",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-22",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'gir_vld': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-20",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-13",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Girona",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'get_mal': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "RCD Mallorca",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "RCD Mallorca",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'cel_rso': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-13",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'osa_ath': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Athletic Club",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "La Liga",
        "homeTeamName": "Athletic Club",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'bar_atm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "La Liga",
        "homeTeamName": "FC Barcelona",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "FC Barcelona",
        "homeGoals": 2,
        "awayGoals": 4
    }
]
  },
  'val_ala': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-14",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'rma_sev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Sevilla",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Real Madrid",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'leg_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "Villarreal",
        "homeGoals": 2,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-05-14",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'lpa_esp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bet_ray': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-15",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'val_rma': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-03",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Real Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "La Liga",
        "homeTeamName": "Real Madrid",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'ray_cel': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-10",
        "competition": "La Liga",
        "homeTeamName": "Rayo Vallecano de Madrid",
        "awayTeamName": "RC Celta de Vigo",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "La Liga",
        "homeTeamName": "RC Celta de Vigo",
        "awayTeamName": "Rayo Vallecano de Madrid",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'ala_gir': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "La Liga",
        "homeTeamName": "Deportivo Alav\u00e9s",
        "awayTeamName": "Girona",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "La Liga",
        "homeTeamName": "Girona",
        "awayTeamName": "Deportivo Alav\u00e9s",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'vld_bet': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "La Liga",
        "homeTeamName": "Real Valladolid",
        "awayTeamName": "Real Betis Balompi\u00e9",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-24",
        "competition": "La Liga",
        "homeTeamName": "Real Betis Balompi\u00e9",
        "awayTeamName": "Real Valladolid",
        "homeGoals": 5,
        "awayGoals": 1
    }
]
  },
  'esp_leg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "La Liga",
        "homeTeamName": "RCD Espanyol de Barcelona",
        "awayTeamName": "CD Legan\u00e9s",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "La Liga",
        "homeTeamName": "CD Legan\u00e9s",
        "awayTeamName": "RCD Espanyol de Barcelona",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'sev_val': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "La Liga",
        "homeTeamName": "Sevilla",
        "awayTeamName": "Valencia",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-11",
        "competition": "La Liga",
        "homeTeamName": "Valencia",
        "awayTeamName": "Sevilla",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'lpa_get': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "La Liga",
        "homeTeamName": "UD Las Palmas",
        "awayTeamName": "Getafe",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "La Liga",
        "homeTeamName": "Getafe",
        "awayTeamName": "UD Las Palmas",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'atm_osa': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "La Liga",
        "homeTeamName": "Club Atl\u00e9tico de Madrid",
        "awayTeamName": "CA Osasuna",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-15",
        "competition": "La Liga",
        "homeTeamName": "CA Osasuna",
        "awayTeamName": "Club Atl\u00e9tico de Madrid",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'rso_vil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-13",
        "competition": "La Liga",
        "homeTeamName": "Real Sociedad de F\u00fatbol",
        "awayTeamName": "Villarreal",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "La Liga",
        "homeTeamName": "Villarreal",
        "awayTeamName": "Real Sociedad de F\u00fatbol",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'bmg_lev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-23",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'rbl_boc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 3,
        "awayGoals": 3
    }
]
  },
  'tsg_kie': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'scf_stu': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'fca_wer': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'm05_uni': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bvb_sge': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-17",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'wob_bay': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'stp_fch': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'uni_stp': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-30",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'stu_m05': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 3,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'sge_tsg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'wer_bvb': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'boc_bmg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'kie_wob': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-24",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'lev_rbl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'fch_fca': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bay_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'bvb_fch': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-13",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'rbl_uni': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 0.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'tsg_lev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 1,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'scf_boc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'wob_sge': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bmg_stu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'kie_bay': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 7.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 1,
        "awayGoals": 6
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 4,
        "awayGoals": 3
    }
]
  },
  'fca_stp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'm05_wer': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-31",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'fca_m05': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-20",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'fch_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'wer_bay': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 0,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-02-07",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'uni_tsg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'boc_kie': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'sge_bmg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lev_wob': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'stu_bvb': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'stp_rbl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'bvb_boc': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-27",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'rbl_fca': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-14",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'scf_stp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'wob_stu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'm05_fch': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bmg_uni': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'bay_lev': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'kie_sge': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 2,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'tsg_wer': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 3,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'fca_bmg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-04",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'lev_kie': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'wer_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-21",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 5,
        "awayGoals": 0
    }
]
  },
  'uni_bvb': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 6,
        "awayGoals": 0
    }
]
  },
  'boc_wob': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'stp_m05': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'fch_rbl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'sge_bay': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 3,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'stu_tsg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bvb_stp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-18",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'lev_sge': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'tsg_boc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'scf_fca': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'm05_rbl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'bmg_fch': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'bay_stu': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-28",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'kie_uni': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'wob_wer': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 2,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'm05_bmg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-25",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-07",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'stu_kie': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'rbl_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'fca_bvb': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'stp_wob': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'wer_lev': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'boc_bay': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 0,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'uni_sge': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'fch_tsg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lev_stu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-01",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 3,
        "awayGoals": 4
    }
]
  },
  'bay_uni': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'sge_boc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 6.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 7,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'tsg_stp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-14",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'wob_fca': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'kie_fch': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'bvb_rbl': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'scf_m05': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'bmg_wer': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 2,
        "awayGoals": 4
    }
]
  },
  'uni_scf': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-08",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'wer_kie': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'm05_bvb': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'boc_lev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-28",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'stp_bay': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'rbl_bmg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'fca_tsg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'stu_sge': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'fch_wob': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bay_fca': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-22",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-04",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'lev_fch': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 5,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'stu_boc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'bvb_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'tsg_rbl': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'wob_uni': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'sge_wer': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'kie_m05': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bmg_stp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'stp_kie': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-29",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'rbl_wob': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 1,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-11",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'wer_stu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'scf_bmg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'fca_boc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'uni_lev': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'bvb_bay': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'm05_tsg': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'fch_sge': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 0,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'stu_uni': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 6.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-06",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 4,
        "awayGoals": 4
    }
]
  },
  'lev_stp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bay_fch': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'sge_fca': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'boc_wer': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'kie_rbl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'bmg_bvb': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'wob_m05': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'tsg_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'scf_wob': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-13",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'm05_bay': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'bmg_kie': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 4,
        "awayGoals": 3
    }
]
  },
  'uni_boc': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'fca_lev': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'stp_wer': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'fch_stu': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-25",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bvb_tsg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'rbl_sge': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'bay_rbl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-20",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 3,
        "awayGoals": 3
    }
]
  },
  'stu_stp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'sge_m05': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'tsg_bmg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 4,
        "awayGoals": 4
    }
]
  },
  'wer_uni': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'kie_fca': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'lev_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'boc_fch': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-02",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'wob_bvb': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'bvb_lev': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-10",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 2,
        "awayGoals": 4
    }
]
  },
  'tsg_wob': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-09",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'fch_uni': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'scf_kie': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'm05_boc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'stp_sge': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'bmg_bay': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'rbl_wer': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'fca_stu': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'kie_bvb': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-14",
        "competition": "Bundesliga",
        "homeTeamName": "Holstein Kiel",
        "awayTeamName": "Borussia Dortmund",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia Dortmund",
        "awayTeamName": "Holstein Kiel",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'lev_m05': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-14",
        "competition": "Bundesliga",
        "homeTeamName": "Bayer 04 Leverkusen",
        "awayTeamName": "1. FSV Mainz 05",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "1. FSV Mainz 05",
        "awayTeamName": "Bayer 04 Leverkusen",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'sge_scf': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-14",
        "competition": "Bundesliga",
        "homeTeamName": "Eintracht Frankfurt",
        "awayTeamName": "SC Freiburg",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "SC Freiburg",
        "awayTeamName": "Eintracht Frankfurt",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'wob_bmg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-14",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Wolfsburg",
        "awayTeamName": "Borussia M\u00f6nchengladbach",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "Borussia M\u00f6nchengladbach",
        "awayTeamName": "VfL Wolfsburg",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'boc_stp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-15",
        "competition": "Bundesliga",
        "homeTeamName": "VfL Bochum 1848",
        "awayTeamName": "FC St. Pauli 1910",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "FC St. Pauli 1910",
        "awayTeamName": "VfL Bochum 1848",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'stu_rbl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-15",
        "competition": "Bundesliga",
        "homeTeamName": "VfB Stuttgart",
        "awayTeamName": "RB Leipzig",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "RB Leipzig",
        "awayTeamName": "VfB Stuttgart",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'bay_tsg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-15",
        "competition": "Bundesliga",
        "homeTeamName": "FC Bayern M\u00fcnchen",
        "awayTeamName": "TSG 1899 Hoffenheim",
        "homeGoals": 5,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "TSG 1899 Hoffenheim",
        "awayTeamName": "FC Bayern M\u00fcnchen",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'wer_fch': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-15",
        "competition": "Bundesliga",
        "homeTeamName": "SV Werder Bremen",
        "awayTeamName": "1. Heidenheim 1846",
        "homeGoals": 3,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "1. Heidenheim 1846",
        "awayTeamName": "SV Werder Bremen",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'uni_fca': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-15",
        "competition": "Bundesliga",
        "homeTeamName": "1. Union Berlin",
        "awayTeamName": "FC Augsburg",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Bundesliga",
        "homeTeamName": "FC Augsburg",
        "awayTeamName": "1. Union Berlin",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'gen_int': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "GenoaC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'par_fio': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'emp_mon': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "AC Monza",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'acm_tor': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Torino",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bol_udi': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-28",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'ver_nap': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-12",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'cag_asr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "AS Roma",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'laz_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Venezia",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "SS Lazio",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'lec_ata': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-19",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'juv_com': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-19",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Como 1907",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-07",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'par_acm': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'udi_laz': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "SS Lazio",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-10",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'int_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "US Lecce",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'mon_gen': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "GenoaC",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-27",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "AC Monza",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'fio_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Venezia",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-12",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'tor_ata': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Torino",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'nap_bol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-07",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'asr_emp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "AS Roma",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'cag_com': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-26",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'ver_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-26",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Juventus",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-03",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'ven_tor': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-30",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Torino",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-02",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Venezia",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'int_ata': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-30",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bol_emp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lec_cag': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "US Lecce",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'laz_acm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "SS Lazio",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'nap_par': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'fio_mon': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "AC Monza",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-13",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'gen_ver': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "GenoaC",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'juv_asr': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "AS Roma",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'udi_com': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-20",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'com_bol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Como 1907",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'emp_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Juventus",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Empoli",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'acm_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Venezia",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "AC Milan",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'gen_asr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "AS Roma",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-17",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "GenoaC",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'ata_fio': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'tor_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "US Lecce",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Torino",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'cag_nap': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'mon_int': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "AC Monza",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'par_udi': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-16",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'laz_ver': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-16",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "SS Lazio",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'cag_emp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-20",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Empoli",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'ver_tor': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-20",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Torino",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ven_gen': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "GenoaC",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-17",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Venezia",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'juv_nap': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Juventus",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'lec_par': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-31",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'fio_laz': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "SS Lazio",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'mon_bol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "AC Monza",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'asr_udi': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "AS Roma",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'int_acm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "AC Milan",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ata_com': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-24",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Como 1907",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'acm_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-27",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "US Lecce",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'udi_int': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'gen_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Juventus",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "GenoaC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bol_ata': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'tor_laz': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "SS Lazio",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-31",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Torino",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'com_ver': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'asr_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Venezia",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "AS Roma",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'emp_fio': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Empoli",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'nap_mon': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "AC Monza",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'par_cag': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-30",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'nap_com': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-04",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Como 1907",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ver_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-04",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Venezia",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-27",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'udi_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-21",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ata_gen': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "GenoaC",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'int_tor': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Torino",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'juv_cag': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Juventus",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'bol_par': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'laz_emp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Empoli",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "SS Lazio",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'mon_asr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "AS Roma",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-24",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "AC Monza",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'fio_acm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'com_par': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Como 1907",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'gen_bol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'acm_udi': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-11",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "AC Milan",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'juv_laz': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "SS Lazio",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'emp_nap': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-14",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Empoli",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'lec_fio': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 0,
        "awayGoals": 6
    },
    {
        "id": "h2h_2",
        "date": "2025-02-28",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ven_ata': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Venezia",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'cag_tor': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Torino",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-24",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'asr_int': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "AS Roma",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ver_mon': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-21",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "AC Monza",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'udi_cag': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-25",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'tor_com': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-25",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Torino",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'nap_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ata_ver': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 6,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 5
    }
]
  },
  'par_emp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'laz_gen': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "GenoaC",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "SS Lazio",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'mon_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Venezia",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "AC Monza",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'int_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Juventus",
        "homeGoals": 4,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'fio_asr': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "AS Roma",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'cag_bol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-29",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'lec_ver': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-29",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'acm_nap': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-29",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'emp_int': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-30",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Empoli",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'ven_udi': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-30",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Venezia",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'ata_mon': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-30",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "AC Monza",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'juv_par': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-30",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'gen_fio': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-31",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "GenoaC",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'com_laz': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-31",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "SS Lazio",
        "homeGoals": 1,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-01-10",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'asr_tor': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-31",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Torino",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'bol_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'udi_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Juventus",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'mon_acm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "AC Milan",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'nap_ata': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'tor_fio': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Torino",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ver_asr': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "AS Roma",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'int_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Venezia",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-12",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'emp_com': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-04",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'par_gen': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-04",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "GenoaC",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-12",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'laz_cag': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-04",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-03",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "SS Lazio",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'gen_com': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-07",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "GenoaC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'lec_emp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-08",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-11",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "US Lecce",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'ven_par': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Venezia",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'cag_acm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "AC Milan",
        "homeGoals": 3,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-11",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'juv_tor': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Torino",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-11",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ata_udi': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-11",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'fio_ver': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'asr_bol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-12",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "AS Roma",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'mon_laz': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "SS Lazio",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "AC Monza",
        "homeGoals": 5,
        "awayGoals": 1
    }
]
  },
  'int_nap': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ver_int': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'acm_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Juventus",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'par_ata': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'gen_cag': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-07",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "GenoaC",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'com_fio': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Como 1907",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'tor_mon': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "AC Monza",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Torino",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'nap_asr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "AS Roma",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'laz_bol': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "SS Lazio",
        "homeGoals": 5,
        "awayGoals": 0
    }
]
  },
  'emp_udi': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-25",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Empoli",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'ven_lec': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-25",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "US Lecce",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Venezia",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'cag_ver': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-29",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-28",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'com_mon': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "AC Monza",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Como 1907",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'acm_emp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Empoli",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "AC Milan",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'bol_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Venezia",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'udi_gen': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "GenoaC",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-04",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'par_laz': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "SS Lazio",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-28",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'tor_nap': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Torino",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'lec_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "US Lecce",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'asr_ata': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-02",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-12",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "AS Roma",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'int_par': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-06",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'ata_acm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-06",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'gen_tor': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Torino",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "GenoaC",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'juv_bol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'asr_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "US Lecce",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "AS Roma",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'fio_cag': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'ver_emp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'ven_com': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Como 1907",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "Venezia",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'nap_laz': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "SS Lazio",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'mon_udi': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-09",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "AC Monza",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'emp_tor': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-13",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Torino",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'cag_ata': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'udi_nap': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'juv_ven': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Venezia",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'lec_mon': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "AC Monza",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "US Lecce",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'bol_fio': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'par_ver': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-31",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'com_asr': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "AS Roma",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Como 1907",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'acm_gen': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "GenoaC",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-05",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "AC Milan",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'laz_int': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-16",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 6
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "SS Lazio",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'ver_acm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-20",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "AC Milan",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'tor_bol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-14",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Torino",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'gen_nap': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-11",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "GenoaC",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'lec_laz': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-21",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "SS Lazio",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'asr_par': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 5,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "AS Roma",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'ven_cag': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "Venezia",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'ata_emp': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Empoli",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 5
    }
]
  },
  'mon_juv': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-22",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "AC Monza",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'fio_udi': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-23",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'int_com': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-23",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Como 1907",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'emp_gen': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-28",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "GenoaC",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'par_mon': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-28",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "AC Monza",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'cag_int': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-28",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'laz_ata': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-28",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "SS Lazio",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'udi_tor': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Torino",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-23",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'nap_ven': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "Venezia",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'juv_fio': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "Juventus",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'acm_asr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-29",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "AS Roma",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-18",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "AC Milan",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'com_lec': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-30",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "US Lecce",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "Como 1907",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'bol_ver': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-30",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'ven_emp': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-04",
        "competition": "Serie A",
        "homeTeamName": "Venezia",
        "awayTeamName": "Empoli",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Serie A",
        "homeTeamName": "Empoli",
        "awayTeamName": "Venezia",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'fio_nap': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-04",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "SSC Napoli",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Serie A",
        "homeTeamName": "SSC Napoli",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ver_udi': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-04",
        "competition": "Serie A",
        "homeTeamName": "Hellas Verona",
        "awayTeamName": "Udinese Calcio",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Serie A",
        "homeTeamName": "Udinese Calcio",
        "awayTeamName": "Hellas Verona",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'mon_cag': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Serie A",
        "homeTeamName": "AC Monza",
        "awayTeamName": "Cagliari Calcio",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Serie A",
        "homeTeamName": "Cagliari Calcio",
        "awayTeamName": "AC Monza",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'lec_gen': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Serie A",
        "homeTeamName": "US Lecce",
        "awayTeamName": "GenoaC",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-14",
        "competition": "Serie A",
        "homeTeamName": "GenoaC",
        "awayTeamName": "US Lecce",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'tor_par': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Serie A",
        "homeTeamName": "Torino",
        "awayTeamName": "Parma Calcio 1913",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Serie A",
        "homeTeamName": "Parma Calcio 1913",
        "awayTeamName": "Torino",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'asr_laz': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Serie A",
        "homeTeamName": "AS Roma",
        "awayTeamName": "SS Lazio",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Serie A",
        "homeTeamName": "SS Lazio",
        "awayTeamName": "AS Roma",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'com_acm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-14",
        "competition": "Serie A",
        "homeTeamName": "Como 1907",
        "awayTeamName": "AC Milan",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Como 1907",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ata_juv': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-14",
        "competition": "Serie A",
        "homeTeamName": "Atalanta BC",
        "awayTeamName": "Juventus",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Serie A",
        "homeTeamName": "Juventus",
        "awayTeamName": "Atalanta BC",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'int_bol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-15",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'fio_int': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-02-06",
        "competition": "Serie A",
        "homeTeamName": "ACF Fiorentina",
        "awayTeamName": "FC Internazionale Milano",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-10",
        "competition": "Serie A",
        "homeTeamName": "FC Internazionale Milano",
        "awayTeamName": "ACF Fiorentina",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'bol_acm': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-02-27",
        "competition": "Serie A",
        "homeTeamName": "Bologna 1909",
        "awayTeamName": "AC Milan",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-09",
        "competition": "Serie A",
        "homeTeamName": "AC Milan",
        "awayTeamName": "Bologna 1909",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'hac_psg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-16",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'sb29_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'sdr_lil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Lille OSC",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'asm_asse': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-17",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "AS Monaco",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'aja_nic': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-14",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'mon1_str': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'tfc_fcn': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 0.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "FC Nantes",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Toulouse",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'ang_rcl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Angers SCO",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ren_ol': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-18",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'psg_mon1': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-23",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 6,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'ol_asm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "AS Monaco",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'lil_ang': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Angers SCO",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Lille OSC",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'asse_hac': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-24",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'rcl_sb29': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'str_ren': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'fcn_aja': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'nic_tfc': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Toulouse",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "OGC Nice",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'om_sdr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-25",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'ol_str': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 6.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-30",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 4,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-28",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'sb29_asse': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 3,
        "awayGoals": 3
    }
]
  },
  'mon1_fcn': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'tfc_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-08-31",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Toulouse",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'asm_rcl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "AS Monaco",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'ang_nic': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "OGC Nice",
        "homeGoals": 1,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Angers SCO",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'hac_aja': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'sdr_ren': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-21",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'lil_psg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-01",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Lille OSC",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'asse_lil': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-13",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Lille OSC",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'om_nic': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'aja_asm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "AS Monaco",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'psg_sb29': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-14",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-01",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 2,
        "awayGoals": 5
    }
]
  },
  'ren_mon1': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'fcn_sdr': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'tfc_hac': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Toulouse",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'str_ang': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Angers SCO",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'rcl_ol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-15",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'nic_asse': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-20",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 8,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "OGC Nice",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'lil_str': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 3,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Lille OSC",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ren_rcl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'sdr_psg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-21",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'asm_hac': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "AS Monaco",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'sb29_tfc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Toulouse",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 2,
        "awayGoals": 4
    }
]
  },
  'ang_fcn': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Angers SCO",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'mon1_aja': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ol_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-22",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 2,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'aja_sb29': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-27",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-14",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'psg_ren': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-27",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'rcl_nic': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "OGC Nice",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'hac_lil': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Lille OSC",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'asm_mon1': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-28",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-17",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "AS Monaco",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'tfc_ol': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Toulouse",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'fcn_asse': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ang_sdr': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Angers SCO",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'str_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-09-29",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'om_ang': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-04",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Angers SCO",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'asse_aja': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-24",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'lil_tfc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Toulouse",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Lille OSC",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'ren_asm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-05",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "AS Monaco",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-25",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'ol_fcn': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "FC Nantes",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'sb29_hac': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'str_rcl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'sdr_mon1': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'nic_psg': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-06",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-25",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "OGC Nice",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'asm_lil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-18",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Lille OSC",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "AS Monaco",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'sb29_ren': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'asse_rcl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'psg_str': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-19",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'hac_ol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 0,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'aja_sdr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'tfc_ang': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Angers SCO",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Toulouse",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'fcn_nic': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "OGC Nice",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-04",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'mon1_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-20",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 0,
        "awayGoals": 5
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 5,
        "awayGoals": 1
    }
]
  },
  'ren_hac': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-25",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 1,
        "awayGoals": 5
    }
]
  },
  'ang_asse': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 4,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Angers SCO",
        "homeGoals": 3,
        "awayGoals": 3
    }
]
  },
  'sdr_sb29': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'rcl_lil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-26",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Lille OSC",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ol_aja': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'nic_asm': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "AS Monaco",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'mon1_tfc': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Toulouse",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-26",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'str_fcn': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "FC Nantes",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'om_psg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-10-27",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'asm_ang': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-01",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Angers SCO",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "AS Monaco",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'lil_ol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-01",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Lille OSC",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'psg_rcl': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-18",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 2
    }
]
  },
  'sb29_nic': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "OGC Nice",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 6,
        "awayGoals": 0
    }
]
  },
  'asse_str': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-02",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-26",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'tfc_sdr': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Toulouse",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'aja_ren': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 4,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'hac_mon1': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'fcn_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-03",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "FC Nantes",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'om_aja': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-08",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-02-22",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'str_asm': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "AS Monaco",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-19",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'rcl_fcn': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "FC Nantes",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'ang_psg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-09",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 2,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Angers SCO",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'nic_lil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Lille OSC",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-01-17",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'mon1_sb29': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'hac_sdr': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ren_tfc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Toulouse",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-03",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'ol_asse': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-10",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'asm_sb29': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-22",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-05",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "AS Monaco",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'psg_tfc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-22",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Toulouse",
        "homeGoals": 3,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'rcl_om': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'asse_mon1': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'sdr_ol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-23",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 4,
        "awayGoals": 0
    }
]
  },
  'lil_ren': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Lille OSC",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'fcn_hac': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "FC Nantes",
        "homeGoals": 3,
        "awayGoals": 2
    }
]
  },
  'aja_ang': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Angers SCO",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-19",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'nic_str': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-24",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'sdr_rcl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-29",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-11",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'ren_asse': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 5,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-08",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'sb29_str': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 0,
        "awayGoals": 0
    }
]
  },
  'psg_fcn': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-11-30",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-22",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'mon1_lil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Lille OSC",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-08",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'hac_ang': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Angers SCO",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-02",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'tfc_aja': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-09",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Toulouse",
        "homeGoals": 2,
        "awayGoals": 2
    }
]
  },
  'ol_nic': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "OGC Nice",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'om_asm': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-01",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "AS Monaco",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-04-12",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'lil_sb29': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-06",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Lille OSC",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'aja_psg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-06",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'asm_tfc': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Toulouse",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-07",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "AS Monaco",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'nic_hac': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "OGC Nice",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'ang_ol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-07",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Angers SCO",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'rcl_mon1': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-01-31",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'str_sdr': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 0.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-06",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'fcn_ren': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-18",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "FC Nantes",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'asse_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-08",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 0,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 5,
        "awayGoals": 1
    }
]
  },
  'tfc_asse': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-13",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Toulouse",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'om_lil': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 0,
    draws: 2,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Lille OSC",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-04",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'aja_rcl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-04-27",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 0,
        "awayGoals": 4
    }
]
  },
  'sdr_asm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-14",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "AS Monaco",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-28",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 3,
        "awayGoals": 0
    }
]
  },
  'mon1_nic': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'ren_ang': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Angers SCO",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-30",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 0,
        "awayGoals": 3
    }
]
  },
  'hac_str': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 4.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 0,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'sb29_fcn': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "FC Nantes",
        "homeGoals": 4,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-07",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'psg_ol': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-15",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-02-23",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 2,
        "awayGoals": 3
    }
]
  },
  'asm_psg': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2024-12-18",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 2,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-02-07",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "AS Monaco",
        "homeGoals": 4,
        "awayGoals": 1
    }
]
  },
  'nic_ren': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-03",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 3,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'asse_sdr': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-04",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 0,
        "awayGoals": 2
    }
]
  },
  'lil_fcn': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-04",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "FC Nantes",
        "homeGoals": 1,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-15",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "Lille OSC",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ol_mon1': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-04",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 1,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-02-16",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 1,
        "awayGoals": 4
    }
]
  },
  'rcl_tfc': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 1,
    draws: 1,
    avgGoals: 1.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Toulouse",
        "homeGoals": 0,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 1
    }
]
  },
  'ang_sb29': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 2,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-03-09",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Angers SCO",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'str_aja': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 2.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 3,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 0,
        "awayGoals": 1
    }
]
  },
  'om_hac': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-05",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 5,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-05-10",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 3
    }
]
  },
  'fcn_asm': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 6.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-10",
        "competition": "Ligue 1",
        "homeTeamName": "FC Nantes",
        "awayTeamName": "AS Monaco",
        "homeGoals": 2,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-02-15",
        "competition": "Ligue 1",
        "homeTeamName": "AS Monaco",
        "awayTeamName": "FC Nantes",
        "homeGoals": 7,
        "awayGoals": 1
    }
]
  },
  'aja_lil': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 0,
    draws: 1,
    avgGoals: 2.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-10",
        "competition": "Ligue 1",
        "homeTeamName": "AJ Auxerre",
        "awayTeamName": "Lille OSC",
        "homeGoals": 0,
        "awayGoals": 0
    },
    {
        "id": "h2h_2",
        "date": "2025-04-20",
        "competition": "Ligue 1",
        "homeTeamName": "Lille OSC",
        "awayTeamName": "AJ Auxerre",
        "homeGoals": 3,
        "awayGoals": 1
    }
]
  },
  'sb29_ol': {
    totalMatches: 6,
    homeWins: 2,
    awayWins: 0,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Brestois 29",
        "awayTeamName": "Olympique Lyonnais",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-02",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique Lyonnais",
        "awayTeamName": "Stade Brestois 29",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'sdr_nic': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Ligue 1",
        "homeTeamName": "Stade de Reims",
        "awayTeamName": "OGC Nice",
        "homeGoals": 2,
        "awayGoals": 4
    },
    {
        "id": "h2h_2",
        "date": "2025-05-02",
        "competition": "Ligue 1",
        "homeTeamName": "OGC Nice",
        "awayTeamName": "Stade de Reims",
        "homeGoals": 1,
        "awayGoals": 0
    }
]
  },
  'ren_om': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 4.5,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-11",
        "competition": "Ligue 1",
        "homeTeamName": "Stade Rennais 1901",
        "awayTeamName": "Olympique de Marseille",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-05-17",
        "competition": "Ligue 1",
        "homeTeamName": "Olympique de Marseille",
        "awayTeamName": "Stade Rennais 1901",
        "homeGoals": 4,
        "awayGoals": 2
    }
]
  },
  'hac_rcl': {
    totalMatches: 6,
    homeWins: 0,
    awayWins: 2,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "Ligue 1",
        "homeTeamName": "Le Havre AC",
        "awayTeamName": "Racing Club de Lens",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-01",
        "competition": "Ligue 1",
        "homeTeamName": "Racing Club de Lens",
        "awayTeamName": "Le Havre AC",
        "homeGoals": 3,
        "awayGoals": 4
    }
]
  },
  'tfc_str': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "Ligue 1",
        "homeTeamName": "Toulouse",
        "awayTeamName": "RC Strasbourg Alsace",
        "homeGoals": 1,
        "awayGoals": 2
    },
    {
        "id": "h2h_2",
        "date": "2025-03-16",
        "competition": "Ligue 1",
        "homeTeamName": "RC Strasbourg Alsace",
        "awayTeamName": "Toulouse",
        "homeGoals": 2,
        "awayGoals": 1
    }
]
  },
  'mon1_ang': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 3.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "Ligue 1",
        "homeTeamName": "Montpellier HSC",
        "awayTeamName": "Angers SCO",
        "homeGoals": 1,
        "awayGoals": 3
    },
    {
        "id": "h2h_2",
        "date": "2025-04-13",
        "competition": "Ligue 1",
        "homeTeamName": "Angers SCO",
        "awayTeamName": "Montpellier HSC",
        "homeGoals": 2,
        "awayGoals": 0
    }
]
  },
  'psg_asse': {
    totalMatches: 6,
    homeWins: 1,
    awayWins: 1,
    draws: 0,
    avgGoals: 5.0,
    recentMeetings: [
    {
        "id": "h2h_1",
        "date": "2025-01-12",
        "competition": "Ligue 1",
        "homeTeamName": "Paris Saint-Germain",
        "awayTeamName": "AS Saint-\u00c9tienne",
        "homeGoals": 2,
        "awayGoals": 1
    },
    {
        "id": "h2h_2",
        "date": "2025-03-29",
        "competition": "Ligue 1",
        "homeTeamName": "AS Saint-\u00c9tienne",
        "awayTeamName": "Paris Saint-Germain",
        "homeGoals": 1,
        "awayGoals": 6
    }
]
  },
};
