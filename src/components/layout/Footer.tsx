/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React from 'react';
import { Cpu, ExternalLink, Shield, Smartphone } from 'lucide-react';

interface FooterProps {
  onOpenDocs?: (tab?: 'architecture' | 'local' | 'deployment' | 'model') => void;
  onOpenModelLab?: () => void;
  onOpenAdmin?: () => void;
  isAppInstalled?: boolean;
  onInstallAppClick?: () => void;
}

export const Footer: React.FC<FooterProps> = React.memo(({
  onOpenDocs,
  onOpenModelLab,
  onOpenAdmin,
  isAppInstalled = false,
  onInstallAppClick
}) => {
  return (
    <footer className="mt-16 border-t border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0F1623] text-slate-500 dark:text-slate-400 text-xs transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Brand Summary */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-heading font-bold text-xs">
                FM
              </span>
              <span className="font-heading font-bold text-slate-900 dark:text-white text-base tracking-tight">
                FootyMetrics
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
              Verified football match analytics and Dixon-Coles probabilistic forecasting across the Top 7 European leagues.
            </p>
          </div>

          {/* Clean Documentation & External Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            {!isAppInstalled && onInstallAppClick && (
              <button
                type="button"
                onClick={onInstallAppClick}
                className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-semibold transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Download App (Android &amp; iOS)</span>
              </button>
            )}
            {onOpenModelLab && (
              <button
                type="button"
                onClick={onOpenModelLab}
                className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium transition-colors"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Model Lab</span>
              </button>
            )}
            {onOpenDocs && (
              <button
                type="button"
                onClick={() => onOpenDocs('model')}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium transition-colors"
              >
                Model Spec
              </button>
            )}
            <a
              href="https://github.com/iykrichie/FootyMetrics"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium transition-colors"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/iykrichie/FootyMetrics/blob/main/COPYRIGHT.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white font-medium transition-colors"
            >
              Copyright &amp; Attribution
            </a>
            <a
              href="https://vantageark.com.ng/#contact"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors"
            >
              <span>Contact</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright, Original Concept Attribution & Admin Link */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="space-y-1">
            <p className="text-slate-600 dark:text-slate-300">
              © 2026 <strong className="font-semibold text-slate-800 dark:text-slate-100">FootyMetrics</strong> · Original Concept, Design &amp; Engineering by{' '}
              <a
                href="https://github.com/iykrichie"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Ikechukwu Mbaliri (@iykrichie)
              </a>
            </p>
            <p>
              Licensed under{' '}
              <a
                href="https://github.com/iykrichie/FootyMetrics/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 dark:decoration-slate-700 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Apache-2.0
              </a>{' '}
              with mandatory{' '}
              <a
                href="https://github.com/iykrichie/FootyMetrics/blob/main/NOTICE"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-300 dark:decoration-slate-700 hover:text-slate-800 dark:hover:text-slate-200"
              >
                NOTICE
              </a>{' '}
              attribution · Informational analytics only (18+)
            </p>
          </div>

          <a
            href="/admin_setup"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/admin_setup');
              if (onOpenAdmin) onOpenAdmin();
            }}
            className="text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white font-medium inline-flex items-center gap-1.5 transition-colors shrink-0"
            title="Site Owner Admin Portal"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Owner Admin</span>
          </a>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
