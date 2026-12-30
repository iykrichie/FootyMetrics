/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { LeagueId, WalkForwardEvaluationReport } from '../../types';
import { RefreshCw, ArrowDownRight, ArrowUpRight, Minus, AlertCircle } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell
} from 'recharts';

type LabTab = 'calibration' | 'value' | 'leagues' | 'teams' | 'audit';
type HalfLifeOption = 'auto' | 90 | 150 | 210 | 300 | 450;

const HALF_LIFE_OPTIONS: { value: HalfLifeOption; label: string }[] = [
  { value: 'auto', label: 'Auto-tuned' },
  { value: 90, label: '90d' },
  { value: 150, label: '150d' },
  { value: 210, label: '210d' },
  { value: 300, label: '300d' },
  { value: 450, label: '450d' }
];

function formatDelta(value: number, lowerIsBetter: boolean, suffix: string = '', decimals: number = 4) {
  const isZero = Math.abs(value) < Math.pow(10, -decimals) * 0.5;
  const improved = lowerIsBetter ? value < 0 : value > 0;
  const sign = value > 0 ? '+' : '';
  const text = `${sign}${value.toFixed(decimals)}${suffix}`;

  if (isZero) {
    return (
      <span className="inline-flex items-center gap-0.5 text-slate-500 dark:text-slate-400 tabular-nums font-medium">
        <Minus className="w-3 h-3" />
        <span>0{suffix}</span>
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-0.5 tabular-nums font-semibold ${
        improved ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
      }`}
    >
      {value < 0 ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
      <span>{text}</span>
    </span>
  );
}

export const MLModelLab: React.FC = () => {
  const [report, setReport] = useState<WalkForwardEvaluationReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRetraining, setIsRetraining] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<LabTab>('calibration');
  const [selectedHalfLife, setSelectedHalfLife] = useState<HalfLifeOption>('auto');
  const [teamLeagueFilter, setTeamLeagueFilter] = useState<LeagueId | 'all'>('all');

  const fetchLabReport = useCallback((signal?: AbortSignal) => {
    setIsLoading(true);
    setErrorMsg(null);
    fetch('/api/model/lab', { signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<WalkForwardEvaluationReport>;
      })
      .then((data) => {
        setReport(data);
        setSelectedHalfLife(
          data.halfLifeMode === 'manual' && [90, 150, 210, 300, 450].includes(data.selectedHalfLifeDays)
            ? (data.selectedHalfLifeDays as HalfLifeOption)
            : 'auto'
        );
        setIsLoading(false);
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        setErrorMsg('Could not load live walk-forward model diagnostics.');
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchLabReport(controller.signal);
    return () => controller.abort();
  }, [fetchLabReport]);

  const handleRetrain = async (halfLifeOverride?: HalfLifeOption) => {
    const targetHalfLife = halfLifeOverride ?? selectedHalfLife;
    setSelectedHalfLife(targetHalfLife);
    setIsRetraining(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/model/retrain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ halfLifeDays: targetHalfLife })
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Model refit failed.');
      } else {
        setReport(data as WalkForwardEvaluationReport);
      }
    } catch {
      setErrorMsg('Unable to reach server to refit the model.');
    } finally {
      setIsRetraining(false);
    }
  };

  const filteredTeams = useMemo(() => {
    if (!report?.teamRatings) return [];
    const list =
      teamLeagueFilter === 'all'
        ? report.teamRatings
        : report.teamRatings.filter((t) => t.leagueId === teamLeagueFilter);
    return list.slice(0, 40);
  }, [report?.teamRatings, teamLeagueFilter]);

  if (isLoading && !report) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-24 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800" />
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800"
            />
          ))}
        </div>
        <div className="h-80 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800" />
      </div>
    );
  }

  if (errorMsg && (!report || report.status !== 'ready')) {
    return (
      <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
        <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">Model Lab Unavailable</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{errorMsg}</p>
        </div>
        <button
          onClick={() => fetchLabReport()}
          className="px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!report || report.status === 'warming' || report.status === 'insufficient_data' || !report.models) {
    return (
      <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Walk-Forward Backtest Is Warming Up
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
          Syncing 180 days of verified completed ESPN matches across all Top 7 European leagues to fit
          time-weighted Dixon-Coles MLE parameters and compute out-of-sample scoring rules.
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
          {report?.totalMatchesInStore || 0} completed matches currently cached
        </p>
        <button
          onClick={() => handleRetrain('auto')}
          disabled={isRetraining}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white rounded-lg transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRetraining ? 'animate-spin' : ''}`} />
          <span>{isRetraining ? 'Fitting Model...' : 'Run Evaluation Now'}</span>
        </button>
      </div>
    );
  }

  const dc = report.models.dcMle;
  const st = report.models.staticV1;
  const nv = report.models.naiveV0;
  const ds = report.deltasVsStatic;

  const kpiCards = [
    {
      label: 'Ranked Probability Score',
      value: dc.rps.toFixed(4),
      baseline: `Static ${st.rps.toFixed(4)}`,
      delta: formatDelta(ds.rps, true, '', 4),
      hint: 'Lower is better · Ordinal 1X2'
    },
    {
      label: 'Log-Loss',
      value: dc.logLoss.toFixed(4),
      baseline: `Static ${st.logLoss.toFixed(4)}`,
      delta: formatDelta(ds.logLoss, true, '', 4),
      hint: 'Lower is better · Cross-entropy'
    },
    {
      label: '3-Way Brier Score',
      value: dc.brierScore.toFixed(4),
      baseline: `Static ${st.brierScore.toFixed(4)}`,
      delta: formatDelta(ds.brierScore, true, '', 4),
      hint: 'Lower is better · 0 to 2 scale'
    },
    {
      label: '1X2 Winner Accuracy',
      value: `${dc.accuracy1x2.toFixed(1)}%`,
      baseline: `Static ${st.accuracy1x2.toFixed(1)}%`,
      delta: formatDelta(ds.accuracy1x2, false, ' pts', 1),
      hint: 'Higher is better · Argmax'
    },
    {
      label: 'Calibration Error (ECE)',
      value: `${dc.ece.toFixed(2)}%`,
      baseline: `Static ${st.ece.toFixed(2)}%`,
      delta: formatDelta(ds.ece, true, ' pts', 2),
      hint: 'Lower is better · Pred vs Obs'
    },
    {
      label: 'Total Goals MAE',
      value: dc.goalMae.toFixed(2),
      baseline: `Static ${st.goalMae.toFixed(2)}`,
      delta: formatDelta(ds.goalMae, true, '', 2),
      hint: 'Lower is better · Per match'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header & Refit Controls */}
      <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Model Lab: Time-Weighted Dixon-Coles MLE
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              <span>{report.evaluatedMatchesCount} out-of-sample matches evaluated</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{report.totalMatchesInStore} total matches in 180-day ESPN store</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>Half-life {report.selectedHalfLifeDays}d (ξ = {report.xiDecayPerDay.toFixed(4)}/day)</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>Tuned L2 λ = {report.ridgeLambda}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>Temperature T = {(report.temperatureScale ?? 1).toFixed(2)}</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              <span>Evaluation window: {report.evaluationStartDate} to {report.evaluationEndDate}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>Warm-up excluded: {report.warmupMatchesCount} matches</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{report.preMatchSnapshots.pendingUpcoming} upcoming snapshots locked</span>
              {report.marketValueBoard && (
                <>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>
                    {report.marketValueBoard.fixturesWithOddsCount} live {report.marketValueBoard.provider} lines
                  </span>
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto max-w-full">
              {HALF_LIFE_OPTIONS.map((opt) => (
                <button
                  key={String(opt.value)}
                  onClick={() => handleRetrain(opt.value)}
                  disabled={isRetraining}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedHalfLife === opt.value
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleRetrain()}
              disabled={isRetraining}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRetraining ? 'animate-spin' : ''}`} />
              <span>{isRetraining ? 'Refitting...' : 'Refit Model'}</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errorMsg}</p>
        )}
      </div>

      {/* KPI Cards: Walk-Forward Proper Scoring Rules */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-2"
          >
            <div className="space-y-1">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-snug">
                {card.label}
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {card.value}
              </div>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-0.5 text-[11px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">{card.baseline}</span>
                {card.delta}
              </div>
              <div className="text-slate-400 dark:text-slate-500">{card.hint}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Side-by-Side Model Benchmark Strip */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            Out-of-Sample Model Comparison
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Weekly refit strictly on matches finished prior to Monday 00:00 UTC (zero leakage)
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-2.5 px-4">Model</th>
                <th className="py-2.5 px-4 text-right">RPS ↓</th>
                <th className="py-2.5 px-4 text-right">Log-Loss ↓</th>
                <th className="py-2.5 px-4 text-right">Brier ↓</th>
                <th className="py-2.5 px-4 text-right">1X2 Acc ↑</th>
                <th className="py-2.5 px-4 text-right">ECE ↓</th>
                <th className="py-2.5 px-4 text-right">Draw Rate (Pred / Obs)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
              <tr className="bg-emerald-50/40 dark:bg-emerald-950/20">
                <td className="py-3 px-4 font-sans">
                  <div className="font-semibold text-slate-900 dark:text-white">Adaptive Dixon-Coles MLE (dc-mle-v2)</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Active · {report.selectedHalfLifeDays}d decay · L2 λ = {report.ridgeLambda} · Temp T = {(report.temperatureScale ?? 1).toFixed(2)}
                  </div>
                </td>
                <td className="py-3 px-4 text-right font-semibold text-emerald-700 dark:text-emerald-400">{dc.rps.toFixed(4)}</td>
                <td className="py-3 px-4 text-right font-semibold text-slate-900 dark:text-white">{dc.logLoss.toFixed(4)}</td>
                <td className="py-3 px-4 text-right font-semibold text-slate-900 dark:text-white">{dc.brierScore.toFixed(4)}</td>
                <td className="py-3 px-4 text-right font-semibold text-slate-900 dark:text-white">{dc.accuracy1x2.toFixed(1)}%</td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{dc.ece.toFixed(2)}%</td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{dc.drawRatePredicted.toFixed(1)}% / {dc.drawRateObserved.toFixed(1)}%</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-4 font-sans">
                  <div className="font-medium text-slate-800 dark:text-slate-200">Legacy Static Baseline (static-v1)</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Fixed team ratings & constant ρ = -0.11</div>
                </td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{st.rps.toFixed(4)}</td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{st.logLoss.toFixed(4)}</td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{st.brierScore.toFixed(4)}</td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{st.accuracy1x2.toFixed(1)}%</td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{st.ece.toFixed(2)}%</td>
                <td className="py-3 px-4 text-right text-slate-700 dark:text-slate-300">{st.drawRatePredicted.toFixed(1)}% / {st.drawRateObserved.toFixed(1)}%</td>
              </tr>
              <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                <td className="py-3 px-4 font-sans">
                  <div className="font-medium text-slate-800 dark:text-slate-200">League Base-Rate Benchmark (naive-v0)</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Expanding historical home / draw / away split</div>
                </td>
                <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{nv.rps.toFixed(4)}</td>
                <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{nv.logLoss.toFixed(4)}</td>
                <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{nv.brierScore.toFixed(4)}</td>
                <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{nv.accuracy1x2.toFixed(1)}%</td>
                <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{nv.ece.toFixed(2)}%</td>
                <td className="py-3 px-4 text-right text-slate-600 dark:text-slate-400">{nv.drawRatePredicted.toFixed(1)}% / {nv.drawRateObserved.toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Segmented Section Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto w-fit max-w-full">
        {(
          [
            { id: 'calibration', label: 'Calibration & Decay' },
            {
              id: 'value',
              label:
                report.marketValueBoard && report.marketValueBoard.opportunities.length > 0
                  ? `Market Edge (${report.marketValueBoard.opportunities.length})`
                  : 'Market Edge (EV)'
            },
            { id: 'leagues', label: 'League Breakdown' },
            { id: 'teams', label: 'Team Ratings' },
            { id: 'audit', label: 'Snapshot Audit' }
          ] as { id: LabTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CALIBRATION, ROLLING RPS & HALF-LIFE TUNING */}
      {activeTab === 'calibration' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Reliability Curve */}
            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Probability Reliability Curve (Out-of-Sample)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Closer to the dashed diagonal means predicted win probabilities match real-world frequency.
                </p>
              </div>
              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={report.calibrationComparison} margin={{ top: 8, right: 16, left: -12, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="binLabel" tick={{ fill: '#64748b', fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: '#64748b', fontSize: 11 }} />
                    <Tooltip formatter={(val: any) => (val === null ? '—' : `${val}%`)} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line
                      type="monotone"
                      dataKey="ideal"
                      name="Perfect Calibration"
                      stroke="#94a3b8"
                      strokeDasharray="4 4"
                      dot={false}
                      strokeWidth={1.5}
                    />
                    <Line
                      type="monotone"
                      dataKey="staticFreq"
                      name="Static Baseline (static-v1)"
                      stroke="#f59e0b"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      connectNulls
                    />
                    <Line
                      type="monotone"
                      dataKey="dcMleFreq"
                      name="Adaptive MLE (dc-mle-v2)"
                      stroke="#10b981"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                      connectNulls
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Half-Life Sensitivity Curve */}
            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Time-Decay Half-Life Tuning (RPS by Half-Life)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Grid search across exponential decay weights φ(t) = exp(−ξt). Highlighted bar is currently active.
                </p>
              </div>
              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={report.halfLifeTrials.map((t) => ({
                      ...t,
                      label: `${t.halfLifeDays}d`
                    }))}
                    margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 11 }} />
                    <YAxis domain={['auto', 'auto']} tick={{ fill: '#64748b', fontSize: 11 }} />
                    <Tooltip
                      formatter={(val: any, name: any) =>
                        name === 'RPS' ? [Number(val).toFixed(4), 'Out-of-Sample RPS'] : [val, name]
                      }
                    />
                    <Bar dataKey="rps" name="RPS" radius={[6, 6, 0, 0]}>
                      {report.halfLifeTrials.map((entry) => (
                        <Cell
                          key={entry.halfLifeDays}
                          fill={entry.isSelected ? '#10b981' : '#64748b'}
                          fillOpacity={entry.isSelected ? 1 : 0.45}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Weekly Rolling RPS Timeline */}
          <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Weekly Out-of-Sample RPS Stability
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Week-by-week Ranked Probability Score across all Top 7 leagues (lower is better).
              </p>
            </div>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={report.rollingTimeline} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="weekStart" tick={{ fill: '#64748b', fontSize: 11 }} />
                  <YAxis domain={['auto', 'auto']} tick={{ fill: '#64748b', fontSize: 11 }} />
                  <Tooltip formatter={(val: any) => Number(val).toFixed(4)} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="naiveRps" name="League Base Rate" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.5} dot={false} />
                  <Line type="monotone" dataKey="staticRps" name="Static Baseline" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2.5 }} />
                  <Line type="monotone" dataKey="dcMleRps" name="Adaptive MLE" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE MARKET EDGE (EV & QUARTER-KELLY) */}
      {activeTab === 'value' && (
        <div className="space-y-6">
          <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Live Sportsbook Edge Scanner (Expected Value & Quarter-Kelly)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-4xl">
              Compares temperature-calibrated <span className="font-mono text-slate-800 dark:text-slate-200">dc-mle-v2</span> probabilities
              strictly against live independent {report.marketValueBoard?.provider || 'DraftKings'} decimal odds embedded in official ESPN match feeds.
              Only edges clearing the conservative <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">+{report.marketValueBoard?.evThresholdPct ?? 5}% EV</span> buffer
              appear below, with Quarter-Kelly (0.25×) stake sizing hard-capped at 3.0% bankroll.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums pt-1">
              Sportsbook: {report.marketValueBoard?.provider || 'DraftKings'}
              <span aria-hidden="true" className="mx-1.5">·</span>
              Upcoming fixtures with live lines: {report.marketValueBoard?.fixturesWithOddsCount ?? 0}
              <span aria-hidden="true" className="mx-1.5">·</span>
              Qualifying +{report.marketValueBoard?.evThresholdPct ?? 5}% EV edges: {report.marketValueBoard?.opportunities.length ?? 0}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Active Positive-EV Opportunities
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Sorted by Expected Value (EV = p_model × O_market − 1)
              </span>
            </div>

            {!report.marketValueBoard || report.marketValueBoard.opportunities.length === 0 ? (
              <div className="p-8 text-center space-y-1.5">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  No upcoming markets currently clear the +{report.marketValueBoard?.evThresholdPct ?? 5}% EV buffer
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  {report.marketValueBoard?.fixturesWithOddsCount
                    ? `Checked ${report.marketValueBoard.fixturesWithOddsCount} upcoming fixtures with live ${report.marketValueBoard.provider} lines. Tight market pricing is normal when probabilities align closely with bookmaker consensus.`
                    : 'No upcoming fixtures currently carry live sportsbook odds from ESPN. Lines populate automatically as matchdays open.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-2.5 px-4">Match</th>
                      <th className="py-2.5 px-3">Market</th>
                      <th className="py-2.5 px-3 text-right">Model %</th>
                      <th className="py-2.5 px-3 text-right">Market % (De-Vig)</th>
                      <th className="py-2.5 px-3 text-right">Book Odds</th>
                      <th className="py-2.5 px-3 text-right">Fair Odds</th>
                      <th className="py-2.5 px-3 text-right">Expected Value</th>
                      <th className="py-2.5 px-4 text-right">0.25× Kelly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
                    {report.marketValueBoard.opportunities.map((opp, idx) => (
                      <tr key={`${opp.fixtureId}_${opp.marketCode}_${idx}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 px-4 font-sans">
                          <div className="font-semibold text-slate-900 dark:text-white">{opp.matchName}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {opp.kickoffDate} · {opp.kickoffTime}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-sans">
                          <div className="font-semibold text-slate-900 dark:text-white">{opp.selection}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">{opp.marketCode}</div>
                        </td>
                        <td className="py-3 px-3 text-right font-semibold text-slate-900 dark:text-white">
                          {opp.modelProbPct}%
                        </td>
                        <td className="py-3 px-3 text-right text-slate-600 dark:text-slate-400">
                          {opp.marketProbPct}%
                        </td>
                        <td className="py-3 px-3 text-right font-semibold text-slate-900 dark:text-white">
                          @{opp.marketOdds.toFixed(2)}
                        </td>
                        <td className="py-3 px-3 text-right text-slate-500 dark:text-slate-400">
                          @{opp.fairOdds.toFixed(2)}
                        </td>
                        <td className="py-3 px-3 text-right font-bold text-emerald-700 dark:text-emerald-400">
                          +{opp.expectedValuePct.toFixed(1)}%
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-slate-900 dark:text-white">
                          {opp.quarterKellyPct.toFixed(2)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: TOP 7 LEAGUE BREAKDOWN & FITTED PARAMETERS */}
      {activeTab === 'leagues' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Per-League Fitted Parameters & Out-of-Sample Scoring
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Each league fits its own home advantage multiplier (e^γ), Dixon-Coles dependence (ρ), and sample-adaptive L2 shrinkage (λ).
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-4">League</th>
                  <th className="py-2.5 px-3 text-right">Train / Eval</th>
                  <th className="py-2.5 px-3 text-right">Avg Goals (H / A)</th>
                  <th className="py-2.5 px-3 text-right">Home Adv (e^γ)</th>
                  <th className="py-2.5 px-3 text-right">Fitted ρ</th>
                  <th className="py-2.5 px-3 text-right">Ridge λ</th>
                  <th className="py-2.5 px-3 text-right">MLE RPS</th>
                  <th className="py-2.5 px-3 text-right">Static RPS</th>
                  <th className="py-2.5 px-3 text-right">Δ RPS</th>
                  <th className="py-2.5 px-4 text-right">MLE Acc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
                {report.leagueSummaries.map((l) => (
                  <tr key={l.leagueId} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-sans">
                      <div className="font-semibold text-slate-900 dark:text-white">{l.leagueName}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {l.converged ? `Converged (${l.iterations} iter)` : 'Fallback / sparse sample'}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">
                      {l.trainingMatches} / {l.evaluatedMatches}
                    </td>
                    <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">
                      {l.avgHomeGoals.toFixed(2)} / {l.avgAwayGoals.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right text-slate-900 dark:text-white">
                      {l.homeAdvantageMult.toFixed(2)}x
                    </td>
                    <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">
                      {l.rho.toFixed(3)}
                    </td>
                    <td className="py-3 px-3 text-right text-slate-700 dark:text-slate-300">
                      {(l.ridgeLambda ?? report.ridgeLambda).toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right font-semibold text-slate-900 dark:text-white">
                      {l.dcMle.rps.toFixed(4)}
                    </td>
                    <td className="py-3 px-3 text-right text-slate-500 dark:text-slate-400">
                      {l.staticV1.rps.toFixed(4)}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {formatDelta(l.rpsDeltaVsStatic, true, '', 4)}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-slate-900 dark:text-white">
                      {l.dcMle.accuracy1x2.toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: EXPLAINABLE TEAM ATTACK / DEFENSE RATINGS */}
      {activeTab === 'teams' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Fitted Attack (α) & Defense (β) Parameters
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Positive α = stronger scoring output; positive β = stronger defense (fewer goals conceded). Effective n shows time-decayed match weight.
              </p>
            </div>
            <select
              value={teamLeagueFilter}
              onChange={(e) => setTeamLeagueFilter(e.target.value as LeagueId | 'all')}
              className="px-3 py-1.5 text-xs font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100"
            >
              <option value="all">All Top 7 Leagues (Top 40)</option>
              {report.leagueSummaries.map((ls) => (
                <option key={ls.leagueId} value={ls.leagueId}>
                  {ls.leagueName}
                </option>
              ))}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-4">Club</th>
                  <th className="py-2.5 px-3">League</th>
                  <th className="py-2.5 px-3 text-right">Attack α</th>
                  <th className="py-2.5 px-3 text-right">Defense β</th>
                  <th className="py-2.5 px-3 text-right">Net Rating</th>
                  <th className="py-2.5 px-3 text-right">GF / GA</th>
                  <th className="py-2.5 px-4 text-right">Played (Eff. n)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
                {filteredTeams.map((t) => (
                  <tr key={`${t.leagueId}_${t.teamKey}`} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-2.5 px-4 font-sans font-semibold text-slate-900 dark:text-white">
                      {t.teamName}
                    </td>
                    <td className="py-2.5 px-3 font-sans text-slate-500 dark:text-slate-400">
                      {t.leagueName}
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right font-semibold ${
                        t.attackAlpha >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {t.attackAlpha >= 0 ? '+' : ''}{t.attackAlpha.toFixed(3)}
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right font-semibold ${
                        t.defenseBeta >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {t.defenseBeta >= 0 ? '+' : ''}{t.defenseBeta.toFixed(3)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold text-slate-900 dark:text-white">
                      {t.netStrength >= 0 ? '+' : ''}{t.netStrength.toFixed(3)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-700 dark:text-slate-300">
                      {t.goalsFor} / {t.goalsAgainst}
                    </td>
                    <td className="py-2.5 px-4 text-right text-slate-500 dark:text-slate-400">
                      {t.matchesPlayed} ({t.effectiveMatches.toFixed(1)})
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: IMMUTABLE PRE-MATCH SNAPSHOT AUDIT & METHODOLOGY */}
      {activeTab === 'audit' && (
        <div className="space-y-6">
          <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Validation Protocol & Pre-Match Integrity
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-4xl">
              Every upcoming Mon–Sun fixture is locked into an immutable snapshot keyed by model version and
              ESPN event ID before kickoff, so future model upgrades never retroactively rewrite past
              forecasts. Backtest metrics above use strict weekly walk-forward validation: each matchweek is
              predicted exclusively from official ESPN results finished before Monday 00:00 UTC.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums pt-1">
              Total locked snapshots: {report.preMatchSnapshots.totalLocked}
              <span aria-hidden="true" className="mx-1.5">·</span>
              Pending upcoming: {report.preMatchSnapshots.pendingUpcoming}
              <span aria-hidden="true" className="mx-1.5">·</span>
              Compute time: {report.computeDurationMs}ms
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Recent Pre-Match Snapshot Registry
              </h3>
            </div>
            {report.preMatchSnapshots.recent.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                No upcoming fixtures locked yet. Snapshots lock automatically after the active matchweek sync completes.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-2.5 px-4">Match</th>
                      <th className="py-2.5 px-3">Kickoff</th>
                      <th className="py-2.5 px-3">Model</th>
                      <th className="py-2.5 px-3 text-right">1 / X / 2</th>
                      <th className="py-2.5 px-3 text-right">xG</th>
                      <th className="py-2.5 px-3 text-right">Top Pick</th>
                      <th className="py-2.5 px-4 text-right">Market Edge</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono tabular-nums">
                    {report.preMatchSnapshots.recent.map((snap) => (
                      <tr key={snap.snapshotKey} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-2.5 px-4 font-sans font-medium text-slate-900 dark:text-white">
                          {snap.matchName}
                        </td>
                        <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{snap.kickoffDate}</td>
                        <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{snap.modelVersion}</td>
                        <td className="py-2.5 px-3 text-right text-slate-700 dark:text-slate-300">
                          {snap.homeWinProb}% / {snap.drawProb}% / {snap.awayWinProb}%
                        </td>
                        <td className="py-2.5 px-3 text-right text-slate-700 dark:text-slate-300">
                          {snap.homeExpectedGoals.toFixed(2)}–{snap.awayExpectedGoals.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-semibold text-slate-900 dark:text-white">
                          {snap.topPickCode} ({snap.topPickProb}%)
                        </td>
                        <td className="py-2.5 px-4 text-right">
                          {typeof snap.bestEvPct === 'number' ? (
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              +{snap.bestEvPct.toFixed(1)}% ({snap.marketOddsProvider || 'Book'})
                            </span>
                          ) : snap.marketOddsProvider ? (
                            <span className="text-slate-500 dark:text-slate-400 font-sans">
                              {snap.marketOddsProvider} · &lt;5%
                            </span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
