/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

export type LeagueId = 'epl' | 'laliga' | 'bundesliga' | 'seriea' | 'ligue1' | 'eredivisie' | 'ligaportugal';

export interface League {
  id: LeagueId;
  name: string;
  code: string;
  country: string;
  flag: string;
  badge: string;
  teamCount: number;
  matchesAnalyzed: number;
  averageGoals: number;
  season: string;
}

export interface MatchFormItem {
  result: 'W' | 'D' | 'L';
  opponent: string;
  score: string;
  isHome: boolean;
  date: string;
}

export interface Team {
  id: string;
  espnTeamId?: string;
  name: string;
  shortName: string;
  leagueId: LeagueId;
  logo: string;
  color: string;
  leaguePosition: number;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsScored: number;
  goalsConceded: number;
  points: number;
  
  // Analytics Metrics
  xG: number;               // Expected Goals per match
  xGA: number;              // Expected Goals Against per match
  formLast5: MatchFormItem[];
  formLast10Score: number;  // 0 - 100 momentum score
  homeFormScore: number;    // 0 - 100
  awayFormScore: number;    // 0 - 100
  
  offensiveRating: number;  // 0 - 100 scale
  defensiveRating: number;  // 0 - 100 scale
  possessionAvg: number;    // e.g. 56.4%
  finishingEfficiency: number; // goals / xG ratio
  cleanSheetRate: number;   // 0 - 1
  bttsRate: number;         // Both teams to score rate 0 - 1
  restDays: number;
}

export interface H2HMeeting {
  id: string;
  date: string;
  competition: string;
  homeTeamName: string;
  awayTeamName: string;
  homeGoals: number;
  awayGoals: number;
}

export interface H2HSummary {
  totalMatches: number;
  homeWins: number;
  awayWins: number;
  draws: number;
  avgGoals: number;
  recentMeetings: H2HMeeting[];
}

export interface InfluencingFactors {
  injuriesAndAbsences: {
    homeTeamKeyAbsences: string[];
    awayTeamKeyAbsences: string[];
    severityRating: 'High' | 'Medium' | 'Low';
    description: string;
  };
  restAndSchedule: {
    homeRestDays: number;
    awayRestDays: number;
    homeMidweekFixture?: string;
    awayMidweekFixture?: string;
    fatigueAdvantage: 'home' | 'away' | 'even';
  };
  weatherAndPitch: {
    condition: string; // e.g., "Heavy Rain", "Clear Skies", "Strong Gusts"
    temperatureC: number;
    windSpeedKmh: number;
    pitchCondition: 'Fast / Wet' | 'Standard Dry' | 'Heavy Surface';
  };
  stakesAndMotivation: {
    homeStakes: string; // e.g. "UCL Spot Race"
    awayStakes: string; // e.g. "Relegation Battle"
    intensityLevel: 'Maximum' | 'High' | 'Moderate';
  };
  refereeProfile: {
    name: string;
    avgYellowsPerGame: number;
    avgRedsPerGame: number;
    strictness: 'Strict' | 'Moderate' | 'Lenient';
  };
}

export interface HistoricalTrendContext {
  rollingMonthsAnalyzed: number; // e.g. 6 months (Aug 2025 - Feb 2026)
  sampleMatchesCount: number; // e.g. 240 matches
  homeTeamXgTrend6Mo: number; // e.g. +0.24 xG change
  awayTeamXgTrend6Mo: number; // e.g. -0.12 xG change
  homeDefensiveTrend6Mo: 'Improving' | 'Stable' | 'Declining';
  awayDefensiveTrend6Mo: 'Improving' | 'Stable' | 'Declining';
  forecastHorizon: 'Week +1' | 'Week +2' | 'Week +3';
}

export interface ContributingFactor {
  factor: string;
  weight: number; // e.g. 0.28
  direction: 'home' | 'away' | 'neutral';
  description: string;
  category?: 'historical' | 'injury' | 'schedule' | 'tactical' | 'weather' | 'motivation';
}

export interface MarketPredictionItem {
  code: '1' | 'X' | '2' | '1X' | '2X' | '12' | 'GG' | 'NG' | 'Over 1.5' | 'Under 1.5' | 'Over 2.5' | 'Under 2.5' | 'Over 3.5' | 'Under 3.5';
  name: string;
  probability: number; // 0 - 100 %
  fairOdds: number;    // e.g. 1.35
  confidenceLevel: 'Very High' | 'High' | 'Medium' | 'Low';
}

export interface RecommendedBet {
  marketCode: string; // e.g. "1X", "Over 1.5", "1", "GG"
  marketName: string; // e.g. "Double Chance 1X (Arsenal or Draw)"
  selection: string;  // e.g. "Arsenal FC or Draw"
  confidenceScore: number; // e.g. 88%
  riskTier: 'Ultra Safe' | 'Low Risk' | 'Value Play' | 'Moderate Risk';
  fairOdds: number;
  reasoning: string;
}

export interface DetailedMarketPredictions {
  oneXTwo: {
    homeWin1: MarketPredictionItem;
    drawX: MarketPredictionItem;
    awayWin2: MarketPredictionItem;
  };
  doubleChance: {
    homeOrDraw1X: MarketPredictionItem;
    awayOrDraw2X: MarketPredictionItem;
    noDraw12: MarketPredictionItem;
  };
  bothTeamsToScore: {
    ggYes: MarketPredictionItem;
    ngNo: MarketPredictionItem;
  };
  goalTotals: {
    over1_5: MarketPredictionItem;
    under1_5: MarketPredictionItem;
    over2_5: MarketPredictionItem;
    under2_5: MarketPredictionItem;
    over3_5: MarketPredictionItem;
    under3_5: MarketPredictionItem;
  };
  bestRecommendedBet: RecommendedBet;
  secondaryRecommendedBets: RecommendedBet[];
}

export type ModelVersion = 'dc-mle-v2' | 'static-v1' | 'naive-v0';

export interface MarketOddsSnapshot {
  provider: string; // e.g. "DraftKings"
  homeDecimalOdds: number;
  drawDecimalOdds: number;
  awayDecimalOdds: number;
  homeOpenOdds?: number;
  drawOpenOdds?: number;
  awayOpenOdds?: number;
  // De-vigged market implied probabilities (0 - 100%)
  homeImpliedProb: number;
  drawImpliedProb: number;
  awayImpliedProb: number;
  overroundPct: number; // e.g. 5.4%
  over2_5DecimalOdds?: number;
  under2_5DecimalOdds?: number;
  over2_5ImpliedProb?: number;
  under2_5ImpliedProb?: number;
}

export interface MarketValueOpportunity {
  marketCode: '1' | 'X' | '2' | 'Over 2.5' | 'Under 2.5';
  selection: string;
  modelProbPct: number;
  marketProbPct: number; // de-vigged
  marketOdds: number;
  fairOdds: number;
  expectedValuePct: number; // e.g. +7.4%
  quarterKellyPct: number;  // 0.25x Kelly capped at 3.0%
}

export interface ModelPredictionMeta {
  modelVersion: ModelVersion;
  halfLifeDays?: number;
  temperatureScale?: number;
  leagueRidgeLambda?: number;
  effectiveHomeMatches?: number;
  effectiveAwayMatches?: number;
  homeAttackAlpha?: number;
  homeDefenseBeta?: number;
  awayAttackAlpha?: number;
  awayDefenseBeta?: number;
  leagueHomeAdvantageGamma?: number;
  leagueRho?: number;
}

export interface MatchMetrics {
  homeWinProb: number;      // 0 - 100
  drawProb: number;         // 0 - 100
  awayWinProb: number;      // 0 - 100
  
  homeExpectedGoals: number; // e.g. 1.85
  awayExpectedGoals: number; // e.g. 0.92
  
  over1_5Prob: number;       // 0 - 100
  over2_5Prob: number;       // 0 - 100
  over3_5Prob: number;       // 0 - 100
  bttsProb: number;          // 0 - 100
  cleanSheetHomeProb: number; // 0 - 100
  cleanSheetAwayProb: number; // 0 - 100
  
  confidenceScore: number;   // 0 - 100
  confidenceInterval: string; // e.g. "± 3.4%"
  modelUncertainty: 'Low' | 'Medium' | 'High';
  
  topFactors: ContributingFactor[];
  historicalContext?: HistoricalTrendContext;
  detailedMarkets?: DetailedMarketPredictions;
  modelMeta?: ModelPredictionMeta;
  valueOpportunities?: MarketValueOpportunity[];
}

export interface FixtureVerification {
  isVerified: boolean;
  source: string; // e.g. "Official ESPN Scoreboard API"
  sourceEventId: string; // e.g. "700778"
  sourceUrl: string; // "https://www.espn.com/soccer/match/_/id/700778"
  verifiedAt: string;
  sourceAttribution: string;
  verifiedFields: {
    competition: boolean;
    teams: boolean;
    kickoffDate: boolean;
    kickoffTime: boolean;
    matchStatus: boolean;
  };
}

export interface Fixture {
  id: string;
  leagueId: LeagueId;
  weekendNumber: 1 | 2 | 3;
  kickoffDate: string;
  kickoffTime: string;
  venue: string;
  referee: string;
  round?: string;
  isOfficialFixture?: boolean;
  source?: string;
  
  homeTeamId: string;
  awayTeamId: string;
  homeTeam: Team;
  awayTeam: Team;
  
  h2h: H2HSummary;
  metrics: MatchMetrics;
  influencingFactors?: InfluencingFactors;
  
  status: 'upcoming' | 'completed';
  result?: {
    homeGoals: number;
    awayGoals: number;
  };

  // Explicit verification integrity metadata & optional live sportsbook odds
  verification?: FixtureVerification;
  marketOdds?: MarketOddsSnapshot;
}

export interface KeyMatchup {
  area: string;
  homePlayerOrGroup: string;
  awayPlayerOrGroup: string;
  verdict: string;
  advantage: 'home' | 'away' | 'even';
}

export interface AIMatchAnalysisReport {
  fixtureId: string;
  generatedAt: string;
  tacticalSummary: string;
  keyMatchups: KeyMatchup[];
  statisticalAnomalies: string[];
  upsetWatch: {
    isPotentialUpset: boolean;
    upsetProbability: number; // 0 - 100
    narrativeReasoning: string;
  };
  modelConfidenceAnalysis: string;
  keyTacticalDrivers: string[];
  predictedMatchFlow: string;
}

export interface CalibrationBin {
  binLabel: string;
  binCenter: number;       // 0 - 100%
  predictedProb: number;   // avg predicted %
  observedFreq: number;    // actual outcome %
  count: number;
}

export interface ProperScoringMetrics {
  sampleCount: number;
  accuracy1x2: number;     // % (0 - 100)
  rps: number;             // Ranked Probability Score (0 - 1, lower is better)
  logLoss: number;         // Multi-class cross-entropy (lower is better)
  brierScore: number;      // 3-way Brier sum((p_k - y_k)^2) (0 - 2, lower is better)
  ece: number;             // Expected Calibration Error % (lower is better)
  goalMae: number;         // Mean Absolute Error on total goals
  drawRatePredicted: number; // %
  drawRateObserved: number;  // %
  calibrationBins: CalibrationBin[];
}

export interface HalfLifeTrialResult {
  halfLifeDays: number;
  xiDecayPerDay: number;
  rps: number;
  logLoss: number;
  brierScore: number;
  accuracy1x2: number;
  isSelected: boolean;
}

export interface TeamFittedRating {
  teamKey: string;
  teamName: string;
  leagueId: LeagueId;
  leagueName: string;
  attackAlpha: number;       // log-scale attack parameter
  defenseBeta: number;       // log-scale defense strength (higher = stronger defense)
  netStrength: number;       // alpha + beta
  attackScore100: number;    // scaled 40-98 for readability
  defenseScore100: number;   // scaled 40-98 for readability
  matchesPlayed: number;
  effectiveMatches: number;  // sum of decay weights for this club
  goalsFor: number;
  goalsAgainst: number;
}

export interface LeagueEvaluationSummary {
  leagueId: LeagueId;
  leagueName: string;
  trainingMatches: number;
  evaluatedMatches: number;
  avgHomeGoals: number;
  avgAwayGoals: number;
  homeAdvantageGamma: number;
  homeAdvantageMult: number;
  rho: number;
  ridgeLambda: number;
  converged: boolean;
  iterations: number;
  dcMle: {
    rps: number;
    logLoss: number;
    brierScore: number;
    accuracy1x2: number;
  };
  staticV1: {
    rps: number;
    logLoss: number;
    brierScore: number;
    accuracy1x2: number;
  };
  naiveV0: {
    rps: number;
    logLoss: number;
    brierScore: number;
    accuracy1x2: number;
  };
  rpsDeltaVsStatic: number;
}

export interface RollingRpsPoint {
  weekStart: string;
  matches: number;
  dcMleRps: number;
  staticRps: number;
  naiveRps: number;
}

export interface PreMatchSnapshotRecord {
  snapshotKey: string;
  fixtureId: string;
  leagueId: LeagueId;
  matchName: string;
  kickoffDate: string;
  modelVersion: ModelVersion;
  capturedAt: string;
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  homeExpectedGoals: number;
  awayExpectedGoals: number;
  topPickCode: string;
  topPickProb: number;
  marketOddsProvider?: string;
  bestEvPct?: number;
  settled: boolean;
}

export interface MarketValueBoardEntry {
  fixtureId: string;
  leagueId: LeagueId;
  matchName: string;
  kickoffDate: string;
  kickoffTime: string;
  marketCode: '1' | 'X' | '2' | 'Over 2.5' | 'Under 2.5';
  selection: string;
  modelProbPct: number;
  marketProbPct: number;
  marketOdds: number;
  fairOdds: number;
  expectedValuePct: number;
  quarterKellyPct: number;
}

export interface WalkForwardEvaluationReport {
  status: 'ready' | 'warming' | 'insufficient_data';
  generatedAt: string;
  computeDurationMs: number;
  activeModelVersion: ModelVersion;
  trainingWindowDays: number;
  trainingStartDate: string;
  trainingEndDate: string;
  evaluationStartDate: string;
  evaluationEndDate: string;
  totalMatchesInStore: number;
  warmupMatchesCount: number;
  evaluatedMatchesCount: number;
  selectedHalfLifeDays: number;
  xiDecayPerDay: number;
  ridgeLambda: number;
  temperatureScale: number;
  halfLifeMode: 'auto' | 'manual';
  halfLifeTrials: HalfLifeTrialResult[];
  models: {
    dcMle: ProperScoringMetrics;
    staticV1: ProperScoringMetrics;
    naiveV0: ProperScoringMetrics;
  };
  deltasVsStatic: {
    rps: number;
    logLoss: number;
    brierScore: number;
    accuracy1x2: number;
    ece: number;
    goalMae: number;
  };
  deltasVsNaive: {
    rps: number;
    logLoss: number;
    brierScore: number;
    accuracy1x2: number;
  };
  calibrationComparison: {
    binLabel: string;
    binCenter: number;
    ideal: number;
    dcMleFreq: number | null;
    staticFreq: number | null;
    count: number;
  }[];
  rollingTimeline: RollingRpsPoint[];
  leagueSummaries: LeagueEvaluationSummary[];
  teamRatings: TeamFittedRating[];
  preMatchSnapshots: {
    totalLocked: number;
    pendingUpcoming: number;
    recent: PreMatchSnapshotRecord[];
  };
  marketValueBoard?: {
    provider: string;
    fixturesWithOddsCount: number;
    evThresholdPct: number;
    opportunities: MarketValueBoardEntry[];
  };
}

export interface ModelPerformanceMetrics {
  modelName: string;
  modelVersion?: ModelVersion;
  lastRetrained: string;
  accuracy: number;        // e.g. 54.2%
  logLoss: number;         // e.g. 0.992
  brierScore: number;      // e.g. 0.584
  rps?: number;            // e.g. 0.204
  ece?: number;            // e.g. 2.8%
  calibrationScore: number; // e.g. 0.97
  testedMatchesCount: number;
  featureImportances: { feature: string; importance: number }[];
  calibrationPoints: { predictedProb: number; actualFreq: number }[];
  historicalAccuracyBySeason: { season: string; accuracy: number; brierScore: number }[];
}

export interface SystemJobLog {
  jobId: string;
  name: string;
  lastRun: string;
  status: 'SUCCESS' | 'RUNNING' | 'SCHEDULED' | 'FAILED';
  recordsProcessed: number;
  executionTimeMs: number;
  nextScheduledRun: string;
}

export interface AdBannerSlot {
  enabled: boolean;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaUrl: string;
  badge: string;
  imageUrl?: string;
  sponsorName: string;
  clicks: number;
  impressions: number;
}

export interface SiteAdminSettings {
  leftAd: AdBannerSlot;
  rightAd: AdBannerSlot;
  mobileAd: AdBannerSlot;
  cacheTtlMinutes: number;
  aiModelPreference: string;
  maintenanceMode: boolean;
  announcementText: string;
  autoSyncEnabled: boolean;
}

export interface CacheOptimizationStats {
  totalRequests: number;
  geminiHits: number;
  geminiMisses: number;
  liveSyncHits: number;
  liveSyncMisses: number;
  cachedFixturesCount: number;
  cachedAiReportsCount: number;
  totalCostSavedUsd: number;
  lastSyncTimestamp: string;
}

// --- WIN & LOSS PREDICTION HISTORY TRACKING TYPES ---

export type PredictionOutcome = 'WON' | 'LOST' | 'VOID' | 'PENDING';

export type PredictionMarketType = 
  | '1X2' 
  | 'OVER_UNDER_2_5' 
  | 'OVER_UNDER_1_5' 
  | 'OVER_UNDER_3_5' 
  | 'BTTS' 
  | 'DOUBLE_CHANCE' 
  | 'VALUE_PLAY';

export interface PredictionHistoryRecord {
  id: string;
  fixtureId?: string;
  date: string; // ISO format or YYYY-MM-DD
  matchName: string; // e.g. "Arsenal vs Chelsea"
  homeTeam: string;
  awayTeam: string;
  homeTeamLogo?: string;
  awayTeamLogo?: string;
  leagueId: LeagueId;
  leagueName: string;

  // Prediction specification
  marketType: PredictionMarketType;
  marketCode?: string; // Exact model market code e.g. '1', '2', 'X', '1X', '2X', 'Over 2.5', 'Under 2.5', 'GG', 'NG'
  marketLabel: string; // e.g. "1X2 Match Winner", "Over 2.5 Goals", "Both Teams to Score"
  selection: string; // e.g. "Arsenal Win", "Over 2.5", "Yes (Both Teams to Score)", "Arsenal or Draw (1X)"
  predictedProbability: number; // 0 - 100%
  fairOdds: number; // Model fair price e.g. 1.48
  closingOdds: number; // Market settlement odds e.g. 1.48
  confidenceLevel: 'Very High' | 'High' | 'Medium' | 'Low';
  stakeUnits: number; // e.g. 1.0

  // Result & Settlement
  actualHomeGoals?: number;
  actualAwayGoals?: number;
  actualScore?: string; // e.g. "3 - 1"
  expectedGoals?: {
    home: number;
    away: number;
  };
  status: PredictionOutcome;
  profitUnits: number; // +0.70 for 1.70 odds win on 1u stake, -1.00 for loss, 0 for void
  payoutUnits: number; // 1.70 for win, 0 for loss, 1.00 for void

  // Analytical Post-Match Notes & Source Verification
  analysisNote: string;
  isModelPick: boolean;
  modelVersion?: ModelVersion;
  loggedAt: string;
  verification?: {
    source: string;
    sourceEventId: string;
    verifiedAt: string;
  };
}

export interface PredictionPerformanceSummary {
  totalPredictions: number;
  settledPredictions: number;
  wonCount: number;
  lostCount: number;
  voidCount: number;
  pendingCount: number;
  strikeRate: number; // Win % e.g. 71.4
  totalUnitsStaked: number;
  netProfitUnits: number;
  roiPercentage: number; // e.g. +14.2%
  longestWinStreak: number;
  currentStreak: { type: 'W' | 'L' | 'NONE'; count: number };
  averageOdds: number;

  // Market Breakdown
  marketBreakdown: {
    marketType: PredictionMarketType;
    marketLabel: string;
    total: number;
    won: number;
    lost: number;
    strikeRate: number;
    profitUnits: number;
    roi: number;
  }[];

  // League Breakdown
  leagueBreakdown: {
    leagueId: LeagueId;
    leagueName: string;
    total: number;
    won: number;
    lost: number;
    strikeRate: number;
    profitUnits: number;
  }[];

  // Cumulative P&L Timeline
  timelineTrends: {
    date: string;
    cumulativeProfit: number;
    strikeRate: number;
    won: number;
    lost: number;
  }[];
}

