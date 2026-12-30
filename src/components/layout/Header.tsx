/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Bot,
  Layers,
  RefreshCw,
  Sun,
  Moon,
  Trophy,
  CheckCircle2,
  Download,
  Menu,
  X,
  ChevronRight,
  Smartphone
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onRefreshData: () => void;
  isRefreshing: boolean;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isAppInstalled?: boolean;
  isNativeInstallReady?: boolean;
  onInstallAppClick?: () => void;
}

const DESKTOP_TABS = [
  { id: 'fixtures', label: 'Predictions' },
  { id: 'history', label: 'History' },
  { id: 'standings', label: 'Standings' },
  { id: 'compare', label: 'Compare' },
  { id: 'ai-reports', label: 'AI Intel' }
] as const;

// Ergonomic 4 primary tabs + 1 "More" sheet trigger = 5 spacious thumb-zone targets (75px+ wide on 375px phones)
const MOBILE_PRIMARY_TABS = [
  { id: 'fixtures', label: 'Matches', icon: BarChart3 },
  { id: 'history', label: 'History', icon: CheckCircle2 },
  { id: 'standings', label: 'Tables', icon: Trophy },
  { id: 'ai-reports', label: 'AI Intel', icon: Bot }
] as const;

export const Header: React.FC<HeaderProps> = React.memo(({
  activeTab,
  onSelectTab,
  onRefreshData,
  isRefreshing,
  darkMode,
  onToggleDarkMode,
  isAppInstalled = false,
  isNativeInstallReady = false,
  onInstallAppClick
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isSecondaryTabActive = activeTab === 'compare';

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobileMenuOpen]);

  const handleMobileSelect = (tabId: string) => {
    onSelectTab(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Single-Row 3-Zone Top Bar (Compact 52px Mobile / 60px Desktop + Safe Area Top) */}
      <header className="sticky top-0 z-30 pt-safe border-b border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-[#0F1623]/95 backdrop-blur-md transition-colors">
        <div className="max-w-[1440px] h-13 sm:h-15 mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-8">

          {/* Zone 1: Clean Single-Line Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('fixtures')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 min-h-[44px] active:scale-[0.98] transition-transform"
          >
            <img
              src="/pwa-192x192.png"
              alt=""
              aria-hidden="true"
              className="w-8 h-8 rounded-lg object-cover shrink-0 border border-slate-200/70 dark:border-slate-700/70"
            />
            <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
              FootyMetrics
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Text Navigation Links (Desktop & Tablet) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 h-full"
          >
            {DESKTOP_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative h-full inline-flex items-center text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-slate-950 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 dark:bg-emerald-400 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Utility Icons + Install App Action */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Install App CTA (Auto-hidden when running in standalone installed PWA mode) */}
            {!isAppInstalled && onInstallAppClick && (
              <button
                type="button"
                onClick={onInstallAppClick}
                className="px-3 sm:px-3.5 py-2 min-h-[40px] sm:min-h-[38px] rounded-lg border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/90 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 active:scale-[0.98] transition-all"
                title="Download FootyMetrics for Android & iOS"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>{isNativeInstallReady ? 'Install App' : 'Get App'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onRefreshData}
              disabled={isRefreshing}
              className="min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-[38px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors disabled:opacity-50"
              aria-label="Sync verified fixtures"
              title="Sync verified fixtures"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-600 dark:text-emerald-400' : ''}`} />
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              className="hidden sm:inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Thumb-Zone Navigation (5 Spacious Destinations on < md) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0F1623]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 h-15">
          {MOBILE_PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id && !isMobileMenuOpen;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleMobileSelect(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] active:scale-[0.96] transition-all ${
                  isActive
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                  />
                )}
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
                <span className="text-[10px] tracking-tight leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}

          {/* 5th Tab: More Action Sheet Trigger */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-more-sheet"
            className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] active:scale-[0.96] transition-all ${
              isMobileMenuOpen || isSecondaryTabActive
                ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {(isMobileMenuOpen || isSecondaryTabActive) && (
              <span
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
              />
            )}
            {isMobileMenuOpen ? <X className="w-5 h-5" strokeWidth={2.25} /> : <Menu className="w-5 h-5" strokeWidth={isSecondaryTabActive ? 2.25 : 1.75} />}
            <span className="text-[10px] tracking-tight leading-none whitespace-nowrap">
              More
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Bottom Sheet Drawer (Secondary Tools, Install App & Theme) */}
      {isMobileMenuOpen && (
        <div
          id="mobile-more-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="More navigation and settings"
          className="md:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="w-full bg-white dark:bg-[#111827] rounded-t-3xl border-t border-slate-200 dark:border-slate-800 shadow-2xl pb-safe max-h-[85dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Grab Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
            </div>

            <div className="px-5 pb-3 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <span className="font-heading text-base font-bold text-slate-900 dark:text-white">
                Tools &amp; App Settings
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
                className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-2">
              {/* Install App Prominent Sheet Card */}
              {!isAppInstalled && onInstallAppClick && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onInstallAppClick();
                  }}
                  className="w-full min-h-[56px] px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white flex items-center justify-between gap-3 transition-all mb-2"
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold leading-tight">Install Mobile App</p>
                      <p className="text-[11px] text-emerald-100 mt-0.5">
                        Download for Android &amp; iOS home screen
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              )}

              {/* Secondary Analytical View */}
              <button
                type="button"
                onClick={() => handleMobileSelect('compare')}
                className={`w-full min-h-[56px] px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors ${
                  activeTab === 'compare'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-900 dark:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">Compare Clubs</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      Side-by-side xG &amp; ratings across Top 7 leagues
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>

              <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onToggleDarkMode}
                  className="w-full min-h-[48px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                  <span>{darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
});

Header.displayName = 'Header';
