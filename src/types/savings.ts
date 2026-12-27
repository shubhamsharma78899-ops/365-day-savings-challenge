export type CompletionEmblem =
  | 'star'
  | 'coin'
  | 'leaf'
  | 'check'
  | 'diamond'
  | 'trophy'
  | 'sparkle'
  | 'shield';

export interface ChallengeConfig {
  id: string;
  title: string;
  startDateISO: string; // YYYY-MM-DD
  endDateISO: string;   // YYYY-MM-DD
  totalDays: number;
  currencySymbol: string;
}

export interface SavingsDay {
  dayNumber: number;
  dateISO: string;
  monthIndex: number; // 0..11
  monthName: string;
  monthShort: string;
  dayOfMonth: number;
  targetAmount: number;
}

export interface CompletedBlockRecord {
  dayNumber: number;
  actualAmount: number;
  completedAtISO: string;
  completedDateKey: string; // YYYY-MM-DD (local calendar date)
  emblem: CompletionEmblem;
  shadeIndex: number; // 0..3
}

export interface UserProfile {
  name: string;
  avatarId: string;
  mascotName: string;
  createdAtISO: string;
}

export interface MonthlyStats {
  monthIndex: number;
  monthName: string;
  monthShort: string;
  totalDays: number;
  completedDays: number;
  targetTotal: number;
  actualSaved: number;
  targetCompletedValue: number;
}

export interface BestSavingDay {
  dateKey: string;
  totalAmount: number;
  blocksCount: number;
}

export type MilestoneTier = 0 | 25 | 50 | 75 | 100;

export interface SavingsStats {
  totalTarget: number;
  totalSaved: number;
  targetCompletedValue: number;
  remainingAmount: number;
  remainingTargetBlocksValue: number;
  completedDaysCount: number;
  pendingDaysCount: number;
  completionPercentage: number;
  amountPercentage: number;
  calendarStreak: number;
  longestStreak: number;
  bestSavingDay: BestSavingDay | null;
  averagePerCompletedBlock: number;
  activeCalendarDays: number;
  monthlyBreakdown: MonthlyStats[];
  milestoneReached: MilestoneTier;
}
