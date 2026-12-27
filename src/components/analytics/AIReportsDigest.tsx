/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useState, useEffect } from 'react';
import { Fixture } from '../../types';
import { Bot, AlertTriangle, ShieldCheck, Sparkles, TrendingUp, ChevronRight, Crown, Lock } from 'lucide-react';

interface AIReportsDigestProps {
  onSelectFixture: (fixture: Fixture) => void;
  isRegisteredUser?: boolean;
  onOpenRegistration?: () => void;
}

export const AIReportsDigest: React.FC<AIReportsDigestProps> = ({
  onSelectFixture,
  isRegisteredUser = false,
  onOpenRegistration
}) => {
  const [digest, setDigest] = useState<{
    highestConfidenceFixtures: Fixture[];
    potentialUpsets: Fixture[];
    mostBalancedFixtures: Fixture[];
    roundSummaryText: string;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/reports/digest', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setDigest(data))
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        console.warn('Unable to load verified AI report digest:', err);
        setDigest({
          highestConfidenceFixtures: [],
          potentialUpsets: [],
          mostBalancedFixtures: [],
          roundSummaryText: 'Verified fixture digest is currently unavailable. Under strict data integrity rules, no fixtures are fabricated or inferred.'
        });
      });
    return () => controller.abort();
  }, []);

  if (!digest) {
    return (
      <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse space-y-4">
        <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="h-32 bg-slate-100 dark:bg-slate-800/60 rounded-xl" />
          <div className="h-32 bg-slate-100 dark:bg-slate-800/60 rounded-xl" />
          <div className="h-32 bg-slate-100 dark:bg-slate-800/60 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Executive Overview Banner */}
      <div className="p-6 bg-slate-900 dark:bg-slate-900 text-white rounded-2xl shadow-md space-y-3 border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-extrabold tracking-tight text-white">AI Executive Match Intelligence Digest</h2>
              <p className="text-xs text-emerald-400 font-semibold tracking-wide">Automated Round Analysis & Statistical Outlier Engine</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isRegisteredUser ? (
              <button
                onClick={onOpenRegistration}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition"
              >
                <Crown className="w-3.5 h-3.5 fill-slate-950" />
                <span>Unlock VIP Reports</span>
              </button>
            ) : (
              <span className="px-3 py-1 bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 rounded-full text-xs font-bold flex items-center gap-1">
                <Crown className="w-3.5 h-3.5 fill-emerald-400" />
                <span>VIP Member Active</span>
              </span>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl font-normal">
          {digest.roundSummaryText}
        </p>
      </div>

      {/* Grid of Digest Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Highest Model Confidence Predictions */}
        <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <h3>Highest Confidence ML Predictions</h3>
            </div>
            <span className="text-xs text-slate-400">Low Model Variance</span>
          </div>

          <div className="space-y-3">
            {digest.highestConfidenceFixtures.map((fix) => (
              <div
                key={fix.id}
                onClick={() => onSelectFixture(fix)}
                className="p-3.5 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/60 transition cursor-pointer flex items-center justify-between text-xs group"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                    {fix.homeTeam.name} vs {fix.awayTeam.name}
                  </div>
                  <div className="text-slate-500 mt-0.5">
                    Model Confidence: <strong className="text-emerald-600 dark:text-emerald-400">{fix.metrics.confidenceScore}%</strong> ({fix.metrics.confidenceInterval})
                  </div>
                </div>

                <div className="text-right flex items-center gap-2">
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">
                    {fix.metrics.homeWinProb >= fix.metrics.awayWinProb ? `${fix.homeTeam.shortName} ${fix.metrics.homeWinProb}%` : `${fix.awayTeam.shortName} ${fix.metrics.awayWinProb}%`}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Potential Statistical Upsets */}
        <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h3>Potential Statistical Upsets Watch</h3>
            </div>
            <span className="text-xs text-slate-400">High Underdog Edge</span>
          </div>

          <div className="space-y-3">
            {digest.potentialUpsets.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">No major upset anomalies detected in current round.</p>
            ) : (
              digest.potentialUpsets.map((fix) => (
                <div
                  key={fix.id}
                  onClick={() => onSelectFixture(fix)}
                  className="p-3.5 bg-amber-50/50 dark:bg-amber-950/20 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800/50 transition cursor-pointer flex items-center justify-between text-xs group"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">
                      {fix.homeTeam.name} vs {fix.awayTeam.name}
                    </div>
                    <div className="text-slate-500 mt-0.5">
                      Underdog {fix.awayTeam.shortName} Win Prob: <strong className="text-amber-600 dark:text-amber-400">{fix.metrics.awayWinProb}%</strong>
                    </div>
                  </div>

                  <div className="text-right flex items-center gap-2">
                    <span className="font-bold text-amber-600 dark:text-amber-400">Upset Edge</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Most Evenly Matched Fixtures */}
        <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 md:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
              <Sparkles className="w-5 h-5 text-blue-500" />
              <h3>Most Evenly Balanced Contests</h3>
            </div>
            <span className="text-xs text-slate-400">Tight Probability Spread</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {digest.mostBalancedFixtures.map((fix) => (
              <div
                key={fix.id}
                onClick={() => onSelectFixture(fix)}
                className="p-4 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/60 transition cursor-pointer space-y-2 text-xs group"
              >
                <div className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  {fix.homeTeam.shortName} vs {fix.awayTeam.shortName}
                </div>
                <div className="flex items-center justify-between text-slate-500">
                  <span>Probabilities:</span>
                  <strong className="text-slate-800 dark:text-slate-200">
                    {fix.metrics.homeWinProb}% / {fix.metrics.drawProb}% / {fix.metrics.awayWinProb}%
                  </strong>
                </div>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  Click for Deep Tactical AI Breakdown →
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
