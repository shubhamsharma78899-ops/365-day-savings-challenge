import React from 'react';
import { CalendarCheck2, Flame, PiggyBank, Target } from 'lucide-react';
import type { SavingsStats } from '../types/savings';
import { formatINR } from '../utils/savings';

interface OverviewCardsProps {
  stats: SavingsStats;
}

export const OverviewCards: React.FC<OverviewCardsProps> = ({ stats }) => {
  return (
    <section aria-label="Savings statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Card 1: Total Saved */}
      <div className="rounded-2xl border border-[#E5E3D8] bg-[#FFFFFF] p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#858A82]">
            Total Saved
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A9BEA8]/25 text-[#244C3A]">
            <PiggyBank className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold tracking-tight text-[#242824]">
          {formatINR(stats.totalSaved)}
        </p>
        <p className="mt-1 text-xs text-[#858A82]">
          Actual deposits across completed blocks
        </p>
      </div>

      {/* Card 2: Remaining Savings */}
      <div className="rounded-2xl border border-[#E5E3D8] bg-[#FFFFFF] p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#858A82]">
            Remaining Savings
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9BD68]/25 text-[#8B6418]">
            <Target className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold tracking-tight text-[#242824]">
          {formatINR(stats.remainingAmount)}
        </p>
        <p className="mt-1 text-xs text-[#858A82]">
          {formatINR(stats.remainingTargetBlocksValue)} in pending block targets
        </p>
      </div>

      {/* Card 3: Days Completed */}
      <div className="rounded-2xl border border-[#E5E3D8] bg-[#FFFFFF] p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#858A82]">
            Days Completed
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A9BEA8]/25 text-[#244C3A]">
            <CalendarCheck2 className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold tracking-tight text-[#242824]">
          {stats.completedDaysCount}{' '}
          <span className="text-base font-medium text-[#858A82]">/ 365</span>
        </p>
        <p className="mt-1 text-xs text-[#858A82]">
          {stats.pendingDaysCount} challenge blocks left
        </p>
      </div>

      {/* Card 4: Calendar Activity Streak */}
      <div className="rounded-2xl border border-[#E5E3D8] bg-[#FFFFFF] p-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#858A82]">
            Calendar Streak
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9BD68]/30 text-[#966B16]">
            <Flame className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-2xl font-bold tracking-tight text-[#242824]">
          {stats.calendarStreak}{' '}
          <span className="text-base font-medium text-[#858A82]">
            {stats.calendarStreak === 1 ? 'day' : 'days'}
          </span>
        </p>
        <p className="mt-1 text-xs text-[#858A82]">
          Consecutive real days active • Best: {stats.longestStreak}d
        </p>
      </div>
    </section>
  );
};
