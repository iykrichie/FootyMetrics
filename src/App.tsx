/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Fixture, League, Team, SiteAdminSettings, PredictionPerformanceSummary } from './types';
import { Header } from './components/layout/Header';
import { WorkspaceToolbar } from './components/layout/WorkspaceToolbar';
import { MatchPredictionsSummary } from './components/fixtures/MatchPredictionsSummary';
import { Footer } from './components/layout/Footer';
import { VerticalAdBanner } from './components/layout/VerticalAdBanner';
import { LEAGUES } from './data/leaguesConfig';
import {
  computePerformanceSummary,
  getStoredPredictionHistory,
  savePredictionHistoryToStorage
} from './data/predictionHistoryData';
import { getCurrentWeekRange } from './utils/dateUtils';
import { ExternalLink, ShieldAlert } from 'lucide-react';

// Code-split secondary views and modals so initial bundle only ships the core dashboard
const PredictionHistoryView = lazy(() =>
  import('./components/analytics/PredictionHistoryView').then((m) => ({ default: m.PredictionHistoryView }))
);
const LeagueStandingsTable = lazy(() =>
  import('./components/analytics/LeagueStandingsTable').then((m) => ({ default: m.LeagueStandingsTable }))
);
const TeamComparisonView = lazy(() =>
  import('./components/analytics/TeamComparisonView').then((m) => ({ default: m.TeamComparisonView }))
);
const AIReportsDigest = lazy(() =>
  import('./components/analytics/AIReportsDigest').then((m) => ({ default: m.AIReportsDigest }))
);
const MLModelLab = lazy(() =>
  import('./components/analytics/MLModelLab').then((m) => ({ default: m.MLModelLab }))
);
const ArchitectureDocs = lazy(() =>
  import('./components/analytics/ArchitectureDocs').then((m) => ({ default: m.ArchitectureDocs }))
);
const MatchAnalysisModal = lazy(() =>
  import('./components/modals/MatchAnalysisModal').then((m) => ({ default: m.MatchAnalysisModal }))
);
const DocsModal = lazy(() =>
  import('./components/modals/DocsModal').then((m) => ({ default: m.DocsModal }))
);
const AdminPanelModal = lazy(() =>
  import('./components/modals/AdminPanelModal').then((m) => ({ default: m.AdminPanelModal }))
);
const UserAuthModal = lazy(() =>
  import('./components/modals/UserAuthModal').then((m) => ({ default: m.UserAuthModal }))
);

const TabLoadingFallback: React.FC = () => (
  <div className="bg-white dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 animate-pulse">
    <div className="h-6 w-56 rounded-md bg-slate-200 dark:bg-slate-800" />
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="h-24 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
      <div className="h-24 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
      <div className="h-24 rounded-lg bg-slate-100 dark:bg-slate-800/70" />
    </div>
    <div className="h-64 rounded-lg bg-slate-100 dark:bg-slate-800/50" />
  </div>
);

export default function App() {
  const [leagues] = useState<League[]>(LEAGUES);
  const [selectedLeagueId, setSelectedLeagueId] = useState<string>('all');
  const [selectedHorizon, setSelectedHorizon] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<string>('fixtures');

  const [fixtures, setFixtures] = useState<Fixture[]>([]);
  const [isLoadingFixtures, setIsLoadingFixtures] = useState<boolean>(true);
  const [teams, setTeams] = useState<Team[]>([]);
  const [isLoadingTeams, setIsLoadingTeams] = useState<boolean>(false);
  const [isFixtureDataUnavailable, setIsFixtureDataUnavailable] = useState<boolean>(false);
  const [fixtureDataErrorMessage, setFixtureDataErrorMessage] = useState<string | null>(null);

  const [selectedFixtureForModal, setSelectedFixtureForModal] = useState<Fixture | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [auditedStats, setAuditedStats] = useState<{ strikeRate: number | null; sampleSize: number }>(() => {
    const cached = getStoredPredictionHistory();
    if (cached.records.length > 0) {
      const summary = computePerformanceSummary(cached.records);
      return {
        strikeRate: summary.settledPredictions > 0 ? summary.strikeRate : null,
        sampleSize: summary.settledPredictions
      };
    }
    return { strikeRate: null, sampleSize: 0 };
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('footymetrics_theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  });

  const [isDocsModalOpen, setIsDocsModalOpen] = useState<boolean>(false);
  const [docsInitialTab, setDocsInitialTab] = useState<'architecture' | 'local' | 'deployment' | 'model'>('architecture');

  // User VIP Registration State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isRegisteredUser, setIsRegisteredUser] = useState<boolean>(() => {
    return localStorage.getItem('soccermatrix_vip_user') === 'true' || localStorage.getItem('footymetrics_vip_user') === 'true';
  });
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    return localStorage.getItem('soccermatrix_vip_email') || localStorage.getItem('footymetrics_vip_email');
  });

  const handleRegisterSuccess = useCallback((email: string) => {
    setIsRegisteredUser(true);
    setUserEmail(email);
    localStorage.setItem('footymetrics_vip_user', 'true');
    localStorage.setItem('footymetrics_vip_email', email);
    localStorage.setItem('soccermatrix_vip_user', 'true');
    localStorage.setItem('soccermatrix_vip_email', email);
  }, []);

  const handleLogout = useCallback(() => {
    setIsRegisteredUser(false);
    setUserEmail(null);
    localStorage.removeItem('soccermatrix_vip_user');
    localStorage.removeItem('soccermatrix_vip_email');
    localStorage.removeItem('footymetrics_vip_user');
    localStorage.removeItem('footymetrics_vip_email');
  }, []);

  // Admin & Ads State
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [adminSettings, setAdminSettings] = useState<SiteAdminSettings | null>(null);

  // Sync dark class & persist theme preference
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('footymetrics_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Load Admin Settings
  const loadAdminSettings = useCallback(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setAdminSettings(data.settings);
      })
      .catch((err) => console.warn('Could not fetch site settings:', err));
  }, []);

  useEffect(() => {
    loadAdminSettings();
    if (window.location.pathname.includes('admin') || window.location.hash.includes('admin')) {
      setIsAdminOpen(true);
    }
  }, [loadAdminSettings]);

  // Lazy-load team dataset from /api/teams only when Standings or Team Comparison is opened
  useEffect(() => {
    if ((activeTab === 'standings' || activeTab === 'compare') && teams.length === 0 && !isLoadingTeams) {
      const controller = new AbortController();
      setIsLoadingTeams(true);
      fetch('/api/teams', { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : []))
        .then((data: Team[]) => {
          if (Array.isArray(data)) {
            setTeams(data);
          }
          setIsLoadingTeams(false);
        })
        .catch((err) => {
          if (err?.name !== 'AbortError') {
            console.warn('Could not load team directory:', err);
            setIsLoadingTeams(false);
          }
        });
      return () => controller.abort();
    }
  }, [activeTab, teams.length, isLoadingTeams]);

  // Track Ad Clicks
  const handleAdClick = useCallback((position: 'left' | 'right' | 'mobile') => {
    fetch('/api/admin/ad-click', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ position })
    }).catch(() => {});
  }, []);

  // Check verification status of the data pipeline
  const checkVerificationStatus = useCallback((signal?: AbortSignal) => {
    fetch('/api/fixtures/verification-status', { signal })
      .then((res) => res.json())
      .then((status) => {
        if (status.isFixtureDataUnavailable) {
          setIsFixtureDataUnavailable(true);
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          console.warn('Verification status check failed:', err);
        }
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    checkVerificationStatus(controller.signal);
    return () => controller.abort();
  }, [checkVerificationStatus]);

  // Load full active Monday–Sunday week for the selected league so every day-of-week count
  // is immediately accurate and day selection filters instantaneously without wiping other days' counts.
  const loadFixtures = useCallback((signal?: AbortSignal) => {
    const params = new URLSearchParams();
    if (selectedLeagueId !== 'all') {
      params.set('leagueId', selectedLeagueId);
    }
    const queryString = params.toString();
    const url = queryString ? `/api/fixtures?${queryString}` : '/api/fixtures';

    const activeWeek = getCurrentWeekRange();
    setIsLoadingFixtures(true);

    fetch(url, { signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then((data: any) => {
        if (data && data.error === 'FIXTURE_DATA_UNAVAILABLE') {
          setIsFixtureDataUnavailable(true);
          setFixtureDataErrorMessage(data.message || 'Verified fixture data is currently unavailable.');
          setFixtures([]);
          setIsLoadingFixtures(false);
          return;
        }

        const list: Fixture[] = Array.isArray(data) ? data : (data.fixtures || []);
        setIsFixtureDataUnavailable(false);
        setFixtureDataErrorMessage(null);

        // Enforce strict Monday through Sunday (7-day) date boundary for the active matchweek
        const strictlyBounded = list
          .filter((f) => f.kickoffDate >= activeWeek.startDate && f.kickoffDate <= activeWeek.endDate)
          .sort((a, b) => a.kickoffDate.localeCompare(b.kickoffDate) || a.kickoffTime.localeCompare(b.kickoffTime));
        setFixtures(strictlyBounded);
        setIsLoadingFixtures(false);
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        console.warn('Verified fixture service communication failed:', err);
        setIsFixtureDataUnavailable(true);
        setFixtureDataErrorMessage('Unable to reach verified football data source. Under strict data integrity rules, no fixtures are fabricated or inferred.');
        setFixtures([]);
        setIsLoadingFixtures(false);
      });
  }, [selectedLeagueId]);

  useEffect(() => {
    const controller = new AbortController();
    loadFixtures(controller.signal);
    return () => controller.abort();
  }, [loadFixtures]);

  // Background-hydrate live 90-day audited prediction stats so the Fixtures KPI strip reflects real verified results
  const hydrateAuditedStats = useCallback((signal?: AbortSignal) => {
    fetch('/api/predictions/history', { signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: any) => {
        if (!data || data.error === 'HISTORY_DATA_UNAVAILABLE') return;
        const records = Array.isArray(data.records) ? data.records : [];
        if (records.length > 0) {
          savePredictionHistoryToStorage({
            records,
            syncedAt: data.lastSyncTime || new Date().toISOString(),
            windowStartDate: data.windowStartDate || null,
            windowEndDate: data.windowEndDate || null
          });
        }
        const summary: PredictionPerformanceSummary | null =
          data.summary || (records.length > 0 ? computePerformanceSummary(records) : null);
        if (summary && summary.settledPredictions > 0) {
          setAuditedStats({
            strikeRate: summary.strikeRate,
            sampleSize: summary.settledPredictions
          });
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          console.warn('Background audited history sync skipped:', err);
        }
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    hydrateAuditedStats(controller.signal);
    return () => controller.abort();
  }, [hydrateAuditedStats]);

  // Trigger Data Refresh pipeline
  const handleRefreshData = useCallback(() => {
    setIsRefreshing(true);
    fetch('/api/jobs/trigger-refresh', { method: 'POST' })
      .then((res) => res.json())
      .then(() => {
        loadFixtures();
        checkVerificationStatus();
        hydrateAuditedStats();
        setIsRefreshing(false);
      })
      .catch((err) => {
        console.error('Refresh error:', err);
        setIsRefreshing(false);
      });
  }, [loadFixtures, checkVerificationStatus, hydrateAuditedStats]);

  const handleHistorySummaryUpdated = useCallback((summary: PredictionPerformanceSummary) => {
    setAuditedStats({
      strikeRate: summary.settledPredictions > 0 ? summary.strikeRate : null,
      sampleSize: summary.settledPredictions
    });
  }, []);

  const handleOpenDocsModal = useCallback((tab?: 'architecture' | 'local' | 'deployment' | 'model') => {
    setDocsInitialTab(tab || 'architecture');
    setIsDocsModalOpen(true);
  }, []);

  const handleToggleDarkMode = useCallback(() => setDarkMode((prev) => !prev), []);
  const handleOpenAdmin = useCallback(() => setIsAdminOpen(true), []);
  const handleOpenRegistration = useCallback(() => setIsAuthModalOpen(true), []);
  const handleNavigateToHistory = useCallback(() => setActiveTab('history'), []);

  const showWorkspaceToolbar = activeTab === 'fixtures' || activeTab === 'standings';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 transition-colors font-sans antialiased pb-16 md:pb-0">

      {/* Optional Site Announcement (Non-Sticky to preserve mobile viewport budget) */}
      {adminSettings?.announcementText && (
        <div className="bg-emerald-700 dark:bg-emerald-900/90 text-white text-xs font-medium py-2 px-4 text-center">
          {adminSettings.announcementText}
        </div>
      )}

      {/* Maintenance Mode Notice */}
      {adminSettings?.maintenanceMode && (
        <div className="bg-amber-500 text-slate-950 text-xs font-semibold py-2 px-4 text-center flex items-center justify-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>Maintenance Mode Active: Scheduled background data syncs are temporarily paused.</span>
        </div>
      )}

      {/* Single-Row Top Bar + Mobile Bottom Tab Bar */}
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onRefreshData={handleRefreshData}
        isRefreshing={isRefreshing}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        isRegisteredUser={isRegisteredUser}
        userEmail={userEmail}
        onOpenRegistration={handleOpenRegistration}
      />

      {/* Responsive Workspace Shell (1440px Desktop Baseline, Mobile/Tablet Fluid) */}
      <div className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex items-start gap-6 xl:gap-8">

        {/* Optional Left Sponsor Rail on XL Desktop */}
        {adminSettings && (
          <VerticalAdBanner
            leftSlot={adminSettings.leftAd}
            rightSlot={adminSettings.rightAd}
            onAdClick={handleAdClick}
          />
        )}

        {/* Primary Content Column */}
        <main className="flex-1 min-w-0 w-full">

          {/* Mobile / Compact Sponsor Notice if enabled */}
          {adminSettings?.mobileAd && adminSettings.mobileAd.enabled && (
            <div className="mb-5 2xl:hidden bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Sponsored</p>
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{adminSettings.mobileAd.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{adminSettings.mobileAd.subtitle}</p>
              </div>
              <a
                href={adminSettings.mobileAd.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleAdClick('mobile')}
                className="px-3.5 py-2 min-h-[40px] bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg whitespace-nowrap inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <span>{adminSettings.mobileAd.ctaText}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Strict Data Integrity Alert Banner if Source Feed is Unavailable */}
          {isFixtureDataUnavailable && (
            <div className="mb-6 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-xl p-4 text-amber-950 dark:text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
                <p className="text-xs leading-relaxed">
                  <strong className="font-semibold">Verified data unavailable: </strong>
                  {fixtureDataErrorMessage || 'Official fixture feed is temporarily unreachable. Under strict integrity rules, no matches are fabricated.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRefreshData}
                disabled={isRefreshing}
                className="px-4 py-2 min-h-[40px] bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
              >
                {isRefreshing ? 'Verifying...' : 'Retry Sync'}
              </button>
            </div>
          )}

          {/* Non-Sticky Workspace Context Bar (Leagues + Active Monday–Sunday Matchweek) */}
          {showWorkspaceToolbar && (
            <WorkspaceToolbar
              leagues={leagues}
              selectedLeagueId={selectedLeagueId}
              onSelectLeague={setSelectedLeagueId}
              showWeekSummary={activeTab === 'fixtures'}
              totalFixturesCount={activeTab === 'fixtures' ? fixtures.length : undefined}
            />
          )}

          {/* TAB 1: MATCH PREDICTIONS SUMMARY */}
          {activeTab === 'fixtures' && (
            <MatchPredictionsSummary
              fixtures={fixtures}
              isLoading={isLoadingFixtures}
              selectedLeagueId={selectedLeagueId}
              onSelectLeague={setSelectedLeagueId}
              onOpenAnalysis={setSelectedFixtureForModal}
              onNavigateToHistory={handleNavigateToHistory}
              selectedHorizon={selectedHorizon}
              onSelectHorizon={setSelectedHorizon}
              isDataUnavailable={isFixtureDataUnavailable}
              onRetrySync={handleRefreshData}
              auditedStrikeRate={auditedStats.strikeRate}
              auditedSampleSize={auditedStats.sampleSize}
            />
          )}

          {/* LAZY-LOADED SECONDARY VIEWS */}
          {activeTab !== 'fixtures' && (
            <Suspense fallback={<TabLoadingFallback />}>
              {activeTab === 'history' && (
                <PredictionHistoryView
                  fixtures={fixtures}
                  leagues={leagues}
                  onSummaryUpdated={handleHistorySummaryUpdated}
                />
              )}

              {activeTab === 'standings' && (
                isLoadingTeams && teams.length === 0 ? (
                  <TabLoadingFallback />
                ) : (
                  <LeagueStandingsTable
                    leagues={leagues}
                    selectedLeagueId={selectedLeagueId === 'all' ? 'epl' : selectedLeagueId}
                    onSelectLeague={setSelectedLeagueId}
                    teams={teams}
                  />
                )
              )}

              {activeTab === 'compare' && (
                isLoadingTeams && teams.length === 0 ? (
                  <TabLoadingFallback />
                ) : (
                  <TeamComparisonView teams={teams} />
                )
              )}

              {activeTab === 'ai-reports' && (
                <AIReportsDigest
                  onSelectFixture={setSelectedFixtureForModal}
                  isRegisteredUser={isRegisteredUser}
                  onOpenRegistration={handleOpenRegistration}
                />
              )}

              {activeTab === 'ml-lab' && <MLModelLab />}

              {activeTab === 'architecture' && <ArchitectureDocs />}
            </Suspense>
          )}
        </main>
      </div>

      {/* Clean Footer */}
      <Footer onOpenDocs={handleOpenDocsModal} onOpenAdmin={handleOpenAdmin} />

      {/* On-Demand Code-Split Modals (mounted only when open) */}
      <Suspense fallback={null}>
        {selectedFixtureForModal && (
          <MatchAnalysisModal
            fixture={selectedFixtureForModal}
            onClose={() => setSelectedFixtureForModal(null)}
            isRegisteredUser={isRegisteredUser}
            onOpenRegistration={handleOpenRegistration}
          />
        )}

        {isAuthModalOpen && (
          <UserAuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            isRegisteredUser={isRegisteredUser}
            userEmail={userEmail}
            onRegisterSuccess={handleRegisterSuccess}
            onLogout={handleLogout}
          />
        )}

        {isDocsModalOpen && (
          <DocsModal
            isOpen={isDocsModalOpen}
            initialTab={docsInitialTab}
            onClose={() => setIsDocsModalOpen(false)}
          />
        )}

        {isAdminOpen && (
          <AdminPanelModal
            isOpen={isAdminOpen}
            onClose={() => setIsAdminOpen(false)}
            onSettingsUpdated={loadAdminSettings}
          />
        )}
      </Suspense>
    </div>
  );
}
