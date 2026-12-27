import type {
  BestSavingDay,
  ChallengeConfig,
  CompletedBlockRecord,
  CompletionEmblem,
  MilestoneTier,
  MonthlyStats,
  SavingsDay,
  SavingsStats,
} from '../types/savings';

export const DEFAULT_CHALLENGE_2027: ChallengeConfig = {
  id: '2027-365-inr',
  title: '2027 365-Day Savings Challenge',
  startDateISO: '2027-01-01',
  endDateISO: '2027-12-31',
  totalDays: 365,
  currencySymbol: '₹',
};

export const COMPLETION_EMBLEMS: CompletionEmblem[] = [
  'star',
  'coin',
  'leaf',
  'check',
  'diamond',
  'trophy',
  'sparkle',
  'shield',
];

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const MONTH_SHORTS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/**
 * Generates all challenge days using UTC calendar math to avoid DST/timezone drift.
 */
export function generateChallengeDays(
  config: ChallengeConfig = DEFAULT_CHALLENGE_2027
): SavingsDay[] {
  const [startYear, startMonth, startDay] = config.startDateISO
    .split('-')
    .map(Number);

  const days: SavingsDay[] = [];
  for (let i = 0; i < config.totalDays; i++) {
    const utcDate = new Date(Date.UTC(startYear, startMonth - 1, startDay + i));
    const year = utcDate.getUTCFullYear();
    const monthIndex = utcDate.getUTCMonth();
    const dayOfMonth = utcDate.getUTCDate();
    const dateISO = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(
      dayOfMonth
    ).padStart(2, '0')}`;

    const dayNumber = i + 1;
    days.push({
      dayNumber,
      dateISO,
      monthIndex,
      monthName: MONTH_NAMES[monthIndex],
      monthShort: MONTH_SHORTS[monthIndex],
      dayOfMonth,
      targetAmount: dayNumber,
    });
  }
  return days;
}

/**
 * Dynamically calculates total target savings:
 * Uses summation over generated days (which equals n * (n + 1) / 2 = ₹66,795 for 365 days).
 */
export function calculateTotalTarget(days: SavingsDay[]): number {
  return days.reduce((sum, day) => sum + day.targetAmount, 0);
}

export function pickEmblemForDay(dayNumber: number): CompletionEmblem {
  // Deterministic hash-like spread so neighboring days vary nicely
  const idx = (dayNumber * 5 + Math.floor(dayNumber / 7) * 3) % COMPLETION_EMBLEMS.length;
  return COMPLETION_EMBLEMS[idx];
}

export function pickShadeForDay(dayNumber: number): number {
  return (dayNumber * 3 + Math.floor(dayNumber / 11)) % 4;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
  })}`;
}

export function formatDateReadable(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  return utc.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function parseDateKeyToUTCDays(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

export function calculateCalendarStreaks(
  records: Record<number, CompletedBlockRecord>,
  todayKey: string = getLocalDateKey()
): { currentStreak: number; longestStreak: number; activeDays: number } {
  const uniqueDays = Array.from(
    new Set(Object.values(records).map((r) => r.completedDateKey))
  ).sort();

  if (uniqueDays.length === 0) {
    return { currentStreak: 0, longestStreak: 0, activeDays: 0 };
  }

  const dayNums = uniqueDays.map(parseDateKeyToUTCDays);
  let longestStreak = 1;
  let running = 1;

  for (let i = 1; i < dayNums.length; i++) {
    if (dayNums[i] === dayNums[i - 1] + 1) {
      running++;
      if (running > longestStreak) longestStreak = running;
    } else {
      running = 1;
    }
  }

  // Current streak is active if the latest activity was today or yesterday
  const todayNum = parseDateKeyToUTCDays(todayKey);
  const lastActivityNum = dayNums[dayNums.length - 1];
  let currentStreak = 0;

  if (todayNum - lastActivityNum <= 1) {
    currentStreak = 1;
    for (let i = dayNums.length - 2; i >= 0; i--) {
      if (dayNums[i + 1] - dayNums[i] === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  return {
    currentStreak,
    longestStreak,
    activeDays: uniqueDays.length,
  };
}

export function getMilestoneTier(percentage: number): MilestoneTier {
  if (percentage >= 100) return 100;
  if (percentage >= 75) return 75;
  if (percentage >= 50) return 50;
  if (percentage >= 25) return 25;
  return 0;
}

export function calculateSavingsStats(
  days: SavingsDay[],
  records: Record<number, CompletedBlockRecord>
): SavingsStats {
  const totalTarget = calculateTotalTarget(days);
  const completedList = Object.values(records);
  const completedDaysCount = completedList.length;
  const pendingDaysCount = days.length - completedDaysCount;

  const totalSaved = completedList.reduce((sum, r) => sum + r.actualAmount, 0);

  const dayMap = new Map<number, SavingsDay>();
  for (const d of days) {
    dayMap.set(d.dayNumber, d);
  }

  let targetCompletedValue = 0;
  for (const rec of completedList) {
    const day = dayMap.get(rec.dayNumber);
    if (day) targetCompletedValue += day.targetAmount;
  }

  const remainingAmount = Math.max(0, totalTarget - totalSaved);
  const remainingTargetBlocksValue = Math.max(0, totalTarget - targetCompletedValue);

  const completionPercentage =
    days.length > 0 ? (completedDaysCount / days.length) * 100 : 0;
  const amountPercentage =
    totalTarget > 0 ? Math.min(100, (totalSaved / totalTarget) * 100) : 0;

  const { currentStreak, longestStreak, activeDays } = calculateCalendarStreaks(records);

  // Best saving day by calendar date
  const byCalendarDate = new Map<string, { totalAmount: number; blocksCount: number }>();
  for (const rec of completedList) {
    const existing = byCalendarDate.get(rec.completedDateKey) ?? {
      totalAmount: 0,
      blocksCount: 0,
    };
    existing.totalAmount += rec.actualAmount;
    existing.blocksCount += 1;
    byCalendarDate.set(rec.completedDateKey, existing);
  }

  let bestSavingDay: BestSavingDay | null = null;
  for (const [dateKey, info] of byCalendarDate.entries()) {
    if (!bestSavingDay || info.totalAmount > bestSavingDay.totalAmount) {
      bestSavingDay = {
        dateKey,
        totalAmount: info.totalAmount,
        blocksCount: info.blocksCount,
      };
    }
  }

  const averagePerCompletedBlock =
    completedDaysCount > 0 ? totalSaved / completedDaysCount : 0;

  // Monthly breakdown
  const monthlyMap = new Map<number, MonthlyStats>();
  for (let m = 0; m < 12; m++) {
    monthlyMap.set(m, {
      monthIndex: m,
      monthName: MONTH_NAMES[m],
      monthShort: MONTH_SHORTS[m],
      totalDays: 0,
      completedDays: 0,
      targetTotal: 0,
      actualSaved: 0,
      targetCompletedValue: 0,
    });
  }

  for (const day of days) {
    const mStat = monthlyMap.get(day.monthIndex)!;
    mStat.totalDays += 1;
    mStat.targetTotal += day.targetAmount;
    const rec = records[day.dayNumber];
    if (rec) {
      mStat.completedDays += 1;
      mStat.actualSaved += rec.actualAmount;
      mStat.targetCompletedValue += day.targetAmount;
    }
  }

  return {
    totalTarget,
    totalSaved,
    targetCompletedValue,
    remainingAmount,
    remainingTargetBlocksValue,
    completedDaysCount,
    pendingDaysCount,
    completionPercentage,
    amountPercentage,
    calendarStreak: currentStreak,
    longestStreak,
    bestSavingDay,
    averagePerCompletedBlock,
    activeCalendarDays: activeDays,
    monthlyBreakdown: Array.from(monthlyMap.values()),
    milestoneReached: getMilestoneTier(completionPercentage),
  };
}

export function exportSavingsToCSV(
  days: SavingsDay[],
  records: Record<number, CompletedBlockRecord>
): void {
  const headers = [
    'Day Number',
    'Challenge Date (2027)',
    'Month',
    'Target Amount (INR)',
    'Status',
    'Actual Saved (INR)',
    'Recorded Calendar Date',
    'Emblem',
  ];

  const rows = days.map((day) => {
    const rec = records[day.dayNumber];
    return [
      day.dayNumber,
      day.dateISO,
      day.monthName,
      day.targetAmount,
      rec ? 'Completed' : 'Pending',
      rec ? rec.actualAmount : 0,
      rec ? rec.completedDateKey : '',
      rec ? rec.emblem : '',
    ].join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `tuki-365-savings-2027-${getLocalDateKey()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
