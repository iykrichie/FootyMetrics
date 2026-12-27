/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React from 'react';
import {
  BarChart3,
  Bot,
  Cpu,
  Layers,
  RefreshCw,
  Sun,
  Moon,
  Trophy,
  Crown,
  CheckCircle2
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onRefreshData: () => void;
  isRefreshing: boolean;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isRegisteredUser?: boolean;
  userEmail?: string | null;
  onOpenRegistration?: () => void;
}

const DESKTOP_TABS = [
  { id: 'fixtures', label: 'Predictions' },
  { id: 'history', label: 'History' },
  { id: 'standings', label: 'Standings' },
  { id: 'compare', label: 'Compare' },
  { id: 'ai-reports', label: 'AI Intel' },
  { id: 'ml-lab', label: 'Model Lab' }
] as const;

const MOBILE_BOTTOM_TABS = [
  { id: 'fixtures', label: 'Matches', icon: BarChart3 },
  { id: 'standings', label: 'Tables', icon: Trophy },
  { id: 'compare', label: 'Compare', icon: Layers },
  { id: 'history', label: 'History', icon: CheckCircle2 },
  { id: 'ai-reports', label: 'AI Intel', icon: Bot },
  { id: 'ml-lab', label: 'Lab', icon: Cpu }
] as const;

export const Header: React.FC<HeaderProps> = React.memo(({
  activeTab,
  onSelectTab,
  onRefreshData,
  isRefreshing,
  darkMode,
  onToggleDarkMode,
  isRegisteredUser = false,
  userEmail,
  onOpenRegistration
}) => {
  return (
    <>
      {/* Single-Row 3-Zone Top Bar (Desktop 60px / Mobile 56px) */}
      <header className="sticky top-0 z-30 h-14 sm:h-15 border-b border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-[#0F1623]/95 backdrop-blur-md transition-colors">
        <div className="max-w-[1440px] h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">

          {/* Zone 1: Clean Single-Line Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('fixtures')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group"
          >
            <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-heading font-bold text-sm tracking-tight shrink-0">
              FM
            </span>
            <span className="font-heading text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0">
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

          {/* Zone 3: Utility Icons + Primary Action */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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
              className="min-h-[44px] min-w-[44px] sm:min-h-[38px] sm:min-w-[38px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenRegistration}
              className={`ml-1 px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors ${
                isRegisteredUser
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white'
              }`}
              title={isRegisteredUser ? `VIP Member: ${userEmail || 'Active'}` : 'Unlock AI Match Reports'}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>{isRegisteredUser ? 'VIP Active' : 'VIP Pass'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Thumb-Zone Navigation (Visible on < md) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0F1623]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-6 h-15">
          {MOBILE_BOTTOM_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
                  isActive
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} />
                <span className="text-[10px] tracking-tight leading-none whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
});

Header.displayName = 'Header';
