/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-4 right-4 sm:right-auto z-50 flex items-center gap-2.5 rounded-xl bg-amber-600 dark:bg-amber-500 text-white dark:text-slate-950 px-4 py-2.5 text-xs font-semibold shadow-lg border border-amber-700/20"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Offline mode — showing cached verified matches and 90-day history.</span>
    </div>
  );
};
