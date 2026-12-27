/**
 * FootyMetrics — Verified Football Analytics & Probabilistic Predictions
 * Copyright (c) 2026 Ikechukwu Mbaliri (@iykrichie)
 * Licensed under the Apache License, Version 2.0 (see LICENSE and NOTICE).
 * SPDX-License-Identifier: Apache-2.0
 * Original Repository: https://github.com/iykrichie/FootyMetrics
 */

/**
 * Date & Single-Week Matchday Utilities for FootyMetrics
 *
 * Strict Single-Week Monday–Sunday Window (7 Calendar Days):
 * - Monday (Day 1, offset 0) through Sunday (Day 7, offset 6)
 * - Strictly excludes next Monday and multi-week carryover fixtures
 */

export interface DayForecastChip {
  offset: number; // 0 = Monday ... 6 = Sunday
  dateStr: string; // YYYY-MM-DD
  dayCode: string; // 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'
  shortDay: string; // 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'
  formattedDate: string; // 'Dec 7', 'Dec 13', etc.
  fullLabel: string; // 'Monday · Dec 7'
  isToday: boolean;
  isTomorrow: boolean;
  isMonday: boolean;
  isSunday: boolean;
  isD7: boolean;
  // UI aliases
  key: string;
  dayBadge: string;
  dayName: string;
}

export interface ActiveWeekRange {
  id: 1;
  name: string;
  horizonCode: string;
  shortLabel: string;
  rangeText: string;
  shortRange: string;
  title: string;
  subtitle: string;
  startDate: string; // Monday YYYY-MM-DD
  endDate: string; // Sunday YYYY-MM-DD
  mondayDate: string;
  sundayDate: string;
  daysCount: 7;
}

function formatYMD(date: Date): string {
  const y = date.getUTCFullYear();
  const mo = String(date.getUTCMonth() + 1).padStart(2, '0');
  const da = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${mo}-${da}`;
}

/**
 * Returns a YYYY-MM-DD UTC string with day offset relative to baseDate
 */
export function getRelativeDateStr(offsetDays: number, baseDate?: Date): string {
  const d = baseDate ? new Date(baseDate) : new Date();
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return formatYMD(d);
}

/**
 * Parses a YYYY-MM-DD string into a safe UTC midnight Date object
 */
export function parseDateString(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

/**
 * Returns the Monday (00:00:00 UTC) of the active week.
 * If today (UTC) is Sunday (day 0), returns the Monday 6 days prior.
 */
export function getMondayOfWeek(baseDate?: Date): Date {
  const d = baseDate ? new Date(baseDate) : new Date();
  const dayOfWeek = d.getUTCDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  d.setUTCDate(d.getUTCDate() + diffToMonday);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

/**
 * Returns the Sunday (23:59:59.999 UTC) of the active week (Monday + 6 days).
 */
export function getSundayOfWeek(baseDate?: Date): Date {
  const mon = getMondayOfWeek(baseDate);
  const sun = new Date(mon);
  sun.setUTCDate(mon.getUTCDate() + 6);
  sun.setUTCHours(23, 59, 59, 999);
  return sun;
}

/**
 * Today's UTC date string in YYYY-MM-DD
 */
export const SYSTEM_TODAY: string = getRelativeDateStr(0);

/**
 * Formats a match kickoff date relative to the active Monday–Sunday week (UTC).
 */
export function formatRelativeDateLabel(dateStr: string, baseDate?: Date): {
  dayLabel: string;
  dayBadge: string;
  shortDate: string;
  offsetDays: number;
  isToday: boolean;
  isTomorrow: boolean;
  isMonday: boolean;
  isSunday: boolean;
  isD7: boolean;
  isWithinWeek: boolean;
  isWithinD7: boolean;
} {
  const now = baseDate ? new Date(baseDate) : new Date();
  const targetDate = parseDateString(dateStr);
  const todayStr = getRelativeDateStr(0, now);
  const tomorrowStr = getRelativeDateStr(1, now);
  const isToday = dateStr === todayStr;
  const isTomorrow = dateStr === tomorrowStr;

  const currentMonday = getMondayOfWeek(now);
  const diffTime = targetDate.getTime() - currentMonday.getTime();
  const offsetDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  const dayOfWeek = targetDate.getUTCDay(); // 0 = Sun, 1 = Mon, ...
  const isMonday = dayOfWeek === 1;
  const isSunday = dayOfWeek === 0;
  const isWithinWeek = offsetDays >= 0 && offsetDays <= 6;

  const shortDate = targetDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  });

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const shortNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const name = dayNames[dayOfWeek] || 'Matchday';
  const short = shortNames[dayOfWeek] || 'Day';

  const dayLabel = isToday ? `Today (${name})` : name;
  const dayBadge = isToday ? 'Today' : short;

  return {
    dayLabel,
    dayBadge,
    shortDate,
    offsetDays,
    isToday,
    isTomorrow,
    isMonday,
    isSunday,
    isD7: isSunday,
    isWithinWeek,
    isWithinD7: isWithinWeek
  };
}

/**
 * Returns the exact 7 days of the active matchweek: Monday (0) through Sunday (6) in UTC.
 */
export function getWeekDaysList(baseDate?: Date): DayForecastChip[] {
  const now = baseDate ? new Date(baseDate) : new Date();
  const monday = getMondayOfWeek(now);
  const todayStr = getRelativeDateStr(0, now);
  const tomorrowStr = getRelativeDateStr(1, now);

  const dayConfigs = [
    { offset: 0, dayName: 'Monday', short: 'Mon', key: 'monday', isMon: true, isSun: false },
    { offset: 1, dayName: 'Tuesday', short: 'Tue', key: 'tuesday', isMon: false, isSun: false },
    { offset: 2, dayName: 'Wednesday', short: 'Wed', key: 'wednesday', isMon: false, isSun: false },
    { offset: 3, dayName: 'Thursday', short: 'Thu', key: 'thursday', isMon: false, isSun: false },
    { offset: 4, dayName: 'Friday', short: 'Fri', key: 'friday', isMon: false, isSun: false },
    { offset: 5, dayName: 'Saturday', short: 'Sat', key: 'saturday', isMon: false, isSun: false },
    { offset: 6, dayName: 'Sunday', short: 'Sun', key: 'sunday', isMon: false, isSun: true }
  ] as const;

  return dayConfigs.map((cfg) => {
    const d = new Date(monday);
    d.setUTCDate(d.getUTCDate() + cfg.offset);
    const dateStr = formatYMD(d);
    const formattedDate = d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC'
    });
    const isToday = dateStr === todayStr;
    const isTomorrow = dateStr === tomorrowStr;

    return {
      offset: cfg.offset,
      dateStr,
      dayCode: cfg.short,
      shortDay: cfg.short,
      formattedDate,
      fullLabel: isToday ? `${cfg.dayName} · ${formattedDate} (Today)` : `${cfg.dayName} · ${formattedDate}`,
      isToday,
      isTomorrow,
      isMonday: cfg.isMon,
      isSunday: cfg.isSun,
      isD7: cfg.isSun,
      key: cfg.key,
      dayBadge: isToday ? 'Today' : cfg.short,
      dayName: cfg.dayName
    };
  });
}

/**
 * Alias kept for backwards compatibility; always returns the exact 7 days (Monday–Sunday) of the active week.
 */
export function getD7DaysList(_weekOffset: number = 0, baseDate?: Date): DayForecastChip[] {
  return getWeekDaysList(baseDate);
}

/**
 * Returns the single active matchweek spanning strictly Monday through Sunday (7 days, UTC).
 */
export function getCurrentWeekRange(baseDate?: Date): ActiveWeekRange {
  const now = baseDate ? new Date(baseDate) : new Date();
  const mon = getMondayOfWeek(now);
  const sun = getSundayOfWeek(now);

  const startShort = mon.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const endShort = sun.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const endWithYear = sun.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

  const startWithDay = mon.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  const endWithDay = sun.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

  const startDate = formatYMD(mon);
  const endDate = formatYMD(sun);
  const rangeText = `${startShort} – ${endWithYear}`;

  return {
    id: 1,
    name: 'This Week',
    horizonCode: 'Mon – Sun',
    shortLabel: `${startShort} – ${endShort}`,
    rangeText,
    shortRange: `${startShort} – ${endShort}`,
    title: `${startWithDay} – ${endWithDay}`,
    subtitle: `Monday to Sunday matchweek · ${rangeText}`,
    startDate,
    endDate,
    mondayDate: startDate,
    sundayDate: endDate,
    daysCount: 7
  };
}

/**
 * Backwards-compatible wrapper exposing only the single active Monday–Sunday week.
 */
export function getWeeklyForecastRanges(baseDate?: Date): Record<1 | 2 | 3, ActiveWeekRange> {
  const currentWeek = getCurrentWeekRange(baseDate);
  return {
    1: currentWeek,
    2: currentWeek,
    3: currentWeek
  };
}
