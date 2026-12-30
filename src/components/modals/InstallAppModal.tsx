/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

import React, { useEffect, useState } from 'react';
import {
  X,
  Download,
  Smartphone,
  Share,
  PlusSquare,
  MoreVertical,
  Check,
  Copy,
  WifiOff,
  Zap,
  ShieldCheck
} from 'lucide-react';
import { DevicePlatform } from '../../hooks/usePWAInstall';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: DevicePlatform;
  isInstallable: boolean;
  isInstalled: boolean;
  onTriggerNativeInstall: () => Promise<boolean>;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  onClose,
  platform,
  isInstallable,
  isInstalled,
  onTriggerNativeInstall
}) => {
  const [selectedOS, setSelectedOS] = useState<'android' | 'ios'>(
    platform === 'ios' ? 'ios' : 'android'
  );
  const [isInstalling, setIsInstalling] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setSelectedOS(platform === 'ios' ? 'ios' : 'android');
  }, [platform, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleNativeInstall = async () => {
    setIsInstalling(true);
    try {
      const accepted = await onTriggerNativeInstall();
      if (accepted) {
        setInstallSuccess(true);
      }
    } finally {
      setIsInstalling(false);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-app-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white dark:bg-[#111827] rounded-t-3xl sm:rounded-2xl border-t sm:border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden pb-safe max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-5 pt-3 sm:pt-5 pb-4 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/pwa-192x192.png"
              alt="FootyMetrics app icon"
              className="w-12 h-12 rounded-2xl border border-slate-200 dark:border-slate-700 shrink-0 object-cover"
            />
            <div className="min-w-0">
              <h2
                id="install-app-title"
                className="font-heading text-lg font-bold text-slate-900 dark:text-white leading-tight"
              >
                Install FootyMetrics
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Full-screen mobile app for Android &amp; iOS
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install dialog"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-1 inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 space-y-5 overflow-y-auto">
          {/* App Value Strip */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
              <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto mb-1" />
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">Instant Launch</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
              <WifiOff className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto mb-1" />
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">Offline Ready</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto mb-1" />
              <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">No App Store</p>
            </div>
          </div>

          {isInstalled || installSuccess ? (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-center space-y-1.5">
              <Check className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto" />
              <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                FootyMetrics is installed
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                Launch it anytime directly from your home screen in full-screen standalone mode.
              </p>
            </div>
          ) : (
            <>
              {/* Platform Selector */}
              <div
                role="tablist"
                aria-label="Choose mobile platform"
                className="grid grid-cols-2 gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedOS === 'android'}
                  onClick={() => setSelectedOS('android')}
                  className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                    selectedOS === 'android'
                      ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Android &amp; Chrome</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedOS === 'ios'}
                  onClick={() => setSelectedOS('ios')}
                  className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 ${
                    selectedOS === 'ios'
                      ? 'bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Share className="w-3.5 h-3.5" />
                  <span>iOS (iPhone / iPad)</span>
                </button>
              </div>

              {selectedOS === 'android' ? (
                <div className="space-y-4">
                  {isInstallable ? (
                    <div className="space-y-3">
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        Your device supports direct one-tap installation. Add FootyMetrics to your Android home screen and app drawer instantly.
                      </p>
                      <button
                        type="button"
                        onClick={handleNativeInstall}
                        disabled={isInstalling}
                        className="w-full min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                      >
                        <Download className="w-4 h-4" />
                        <span>{isInstalling ? 'Preparing Installer...' : 'Install FootyMetrics App'}</span>
                      </button>
                    </div>
                  ) : (
                    <ol className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          1
                        </span>
                        <span className="leading-relaxed">
                          Open this page in <strong className="text-slate-900 dark:text-white">Google Chrome</strong> or <strong className="text-slate-900 dark:text-white">Samsung Internet</strong> on your Android phone.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          2
                        </span>
                        <span className="leading-relaxed">
                          Tap the browser menu{' '}
                          <span className="inline-flex items-center align-middle px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                            <MoreVertical className="w-3.5 h-3.5" />
                          </span>{' '}
                          in the top-right corner.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          3
                        </span>
                        <span className="leading-relaxed">
                          Select <strong className="text-slate-900 dark:text-white">Install app</strong> or <strong className="text-slate-900 dark:text-white">Add to Home screen</strong>, then tap <strong className="text-slate-900 dark:text-white">Install</strong>.
                        </span>
                      </li>
                    </ol>
                  )}
                </div>
              ) : (
                <ol className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span className="leading-relaxed">
                      Open FootyMetrics in <strong className="text-slate-900 dark:text-white">Safari</strong> on your iPhone or iPad.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span className="leading-relaxed">
                      Tap the <strong className="text-slate-900 dark:text-white">Share</strong> button{' '}
                      <span className="inline-flex items-center align-middle px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        <Share className="w-3.5 h-3.5" />
                      </span>{' '}
                      at the bottom of Safari.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-num font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span className="leading-relaxed">
                      Scroll down and tap <strong className="text-slate-900 dark:text-white">Add to Home Screen</strong>{' '}
                      <span className="inline-flex items-center align-middle px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        <PlusSquare className="w-3.5 h-3.5" />
                      </span>
                      , then tap <strong className="text-slate-900 dark:text-white">Add</strong>.
                    </span>
                  </li>
                </ol>
              )}

              {/* Quick Link Copy for Opening on Mobile */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Viewing on desktop? Copy link to open on your phone.
                </span>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="px-3 py-2 min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
