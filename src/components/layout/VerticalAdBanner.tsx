/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React from 'react';
import { AdBannerSlot } from '../../types';
import { ExternalLink } from 'lucide-react';

interface VerticalAdBannerProps {
  leftSlot?: AdBannerSlot;
  rightSlot?: AdBannerSlot;
  onAdClick?: (position: 'left' | 'right') => void;
}

export const VerticalAdBanner: React.FC<VerticalAdBannerProps> = React.memo(({ leftSlot, rightSlot, onAdClick }) => {
  const activeSlots = [
    { slot: leftSlot, pos: 'left' as const },
    { slot: rightSlot, pos: 'right' as const }
  ].filter((item) => item.slot && item.slot.enabled);

  if (activeSlots.length === 0) return null;

  return (
    <aside className="hidden 2xl:flex w-60 flex-col gap-4 shrink-0 sticky top-20 self-start">
      {activeSlots.map(({ slot, pos }) => {
        if (!slot) return null;
        return (
          <div
            key={pos}
            className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800/90 rounded-xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Sponsored</span>
              <span className="truncate max-w-[120px] font-medium text-slate-600 dark:text-slate-300">
                {slot.sponsorName || 'Partner'}
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white leading-snug">
                {slot.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {slot.subtitle}
              </p>
            </div>

            <a
              href={slot.ctaUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onAdClick && onAdClick(pos)}
              className="w-full py-2 px-3 min-h-[38px] bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>{slot.ctaText || 'Learn More'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <p className="text-[10px] text-slate-400 dark:text-slate-500 text-center">
              18+ T&amp;Cs apply.
            </p>
          </div>
        );
      })}
    </aside>
  );
});

VerticalAdBanner.displayName = 'VerticalAdBanner';
