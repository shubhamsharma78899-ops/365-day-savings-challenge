import React, { useMemo, useState } from 'react';
import {
  Check,
  Coins,
  Gem,
  Leaf,
  Shield,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import type {
  CompletedBlockRecord,
  CompletionEmblem,
  MonthlyStats,
  SavingsDay,
} from '../types/savings';
import { formatDateReadable, formatINR } from '../utils/savings';

type FilterMode = 'all' | 'pending' | 'completed';

interface SavingsGridProps {
  days: SavingsDay[];
  records: Record<number, CompletedBlockRecord>;
  monthlyBreakdown: MonthlyStats[];
  recentlyCompletedDay: number | null;
  onSelectDay: (day: SavingsDay) => void;
}

const COMPLETED_SHADES = [
  'bg-[#DCEAD9] border-[#8FB08C] text-[#1E4031]',
  'bg-[#D2E5D0] border-[#7FA37C] text-[#1B3A2C]',
  'bg-[#E4EFE0] border-[#9BB898] text-[#244C3A]',
  'bg-[#CAE0C9] border-[#739871] text-[#1A382A]',
];

export const EmblemIcon: React.FC<{
  emblem: CompletionEmblem;
  className?: string;
}> = ({ emblem, className = 'h-4 w-4' }) => {
  switch (emblem) {
    case 'star':
      return <Star className={className} fill="currentColor" strokeWidth={1.8} />;
    case 'coin':
      return <Coins className={className} strokeWidth={2.2} />;
    case 'leaf':
      return <Leaf className={className} strokeWidth={2.2} />;
    case 'check':
      return <Check className={className} strokeWidth={2.8} />;
    case 'diamond':
      return <Gem className={className} strokeWidth={2.1} />;
    case 'trophy':
      return <Trophy className={className} strokeWidth={2.1} />;
    case 'sparkle':
      return <Sparkles className={className} strokeWidth={2.1} />;
    case 'shield':
      return <Shield className={className} strokeWidth={2.1} />;
  }
};

export const SavingsGrid: React.FC<SavingsGridProps> = ({
  days,
  records,
  monthlyBreakdown,
  recentlyCompletedDay,
  onSelectDay,
}) => {
  const [filter, setFilter] = useState<FilterMode>('all');

  const daysByMonth = useMemo(() => {
    const grouped: SavingsDay[][] = Array.from({ length: 12 }, () => []);
    for (const d of days) {
      grouped[d.monthIndex].push(d);
    }
    return grouped;
  }, [days]);

  const jumpToMonth = (monthIndex: number) => {
    const el = document.getElementById(`month-section-${monthIndex}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="365-Day Savings Grid"
      className="rounded-3xl border border-[#E5E3D8] bg-[#FFFFFF] p-5 shadow-2xs sm:p-7"
    >
      {/* Top Controls: Title, Legend, Filters */}
      <div className="flex flex-col gap-4 border-b border-[#E5E3D8] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#242824]">
            The 365-Day Savings Board
          </h2>
          <p className="mt-0.5 text-sm text-[#858A82]">
            Tap any block to record a deposit—complete big or small days in any order.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Compact Legend */}
          <div className="flex items-center gap-3 rounded-xl border border-[#E5E3D8] bg-[#F8F7F2] px-3 py-1.5 text-xs text-[#242824]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded border border-[#D8D5C8] bg-[#F8F7F2]" />
              <span>Pending</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded border border-[#7FA37C] bg-[#D2E5D0] text-[#1B3A2C]">
                <Star className="h-2.5 w-2.5" fill="currentColor" />
              </span>
              <span>Completed</span>
            </span>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter savings blocks"
            className="inline-flex rounded-xl border border-[#E5E3D8] bg-[#F8F7F2] p-1"
          >
            {(
              [
                { key: 'all', label: 'All (365)' },
                { key: 'pending', label: 'Pending' },
                { key: 'completed', label: 'Completed' },
              ] as const
            ).map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#244C3A] text-white shadow-2xs'
                      : 'text-[#858A82] hover:text-[#242824]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Month Jump Navigation */}
      <nav
        aria-label="Jump to month"
        className="mt-4 flex flex-wrap items-center gap-1.5"
      >
        {monthlyBreakdown.map((m) => {
          const isMonthDone = m.completedDays === m.totalDays;
          return (
            <button
              key={m.monthIndex}
              type="button"
              onClick={() => jumpToMonth(m.monthIndex)}
              className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                isMonthDone
                  ? 'border-[#8FB08C] bg-[#DCEAD9] text-[#1E4031]'
                  : 'border-[#E5E3D8] bg-[#F8F7F2] text-[#242824] hover:border-[#A9BEA8] hover:bg-[#F1EFE7]'
              }`}
            >
              {m.monthShort}{' '}
              <span className="font-normal text-[#858A82]">
                {m.completedDays}/{m.totalDays}
              </span>
            </button>
          );
        })}
      </nav>

      {/* 12 Month Sections */}
      <div className="mt-5 space-y-8">
        {daysByMonth.map((monthDays, monthIndex) => {
          const mStat = monthlyBreakdown[monthIndex];
          const filteredDays = monthDays.filter((day) => {
            const isCompleted = Boolean(records[day.dayNumber]);
            if (filter === 'completed') return isCompleted;
            if (filter === 'pending') return !isCompleted;
            return true;
          });

          if (filteredDays.length === 0) {
            return null;
          }

          return (
            <div
              key={monthIndex}
              id={`month-section-${monthIndex}`}
              className="scroll-mt-24"
            >
              {/* Month Separator & Label */}
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F1EFE7] pb-2">
                <div className="flex items-baseline gap-2.5">
                  <h3 className="text-base font-bold text-[#242824]">
                    {mStat.monthName} 2027
                  </h3>
                  <span className="text-xs font-medium text-[#858A82]">
                    {mStat.completedDays} of {mStat.totalDays} days completed
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#244C3A]">
                  {formatINR(mStat.actualSaved)} saved
                  <span className="font-normal text-[#858A82]">
                    {' '}
                    / {formatINR(mStat.targetTotal)} target
                  </span>
                </span>
              </div>

              {/* Responsive Block Grid */}
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
                {filteredDays.map((day) => {
                  const record = records[day.dayNumber];
                  const isCompleted = Boolean(record);
                  const isJustCompleted = recentlyCompletedDay === day.dayNumber;

                  if (isCompleted && record) {
                    const shadeClass =
                      COMPLETED_SHADES[record.shadeIndex % COMPLETED_SHADES.length];
                    return (
                      <button
                        key={day.dayNumber}
                        type="button"
                        onClick={() => onSelectDay(day)}
                        aria-label={`Day ${day.dayNumber}, completed, saved ${formatINR(
                          record.actualAmount
                        )}`}
                        title={`Day ${day.dayNumber} (${formatDateReadable(
                          day.dateISO
                        )}) — Completed! Saved ${formatINR(record.actualAmount)}`}
                        className={`group relative flex min-h-[62px] flex-col items-center justify-center rounded-xl border p-1.5 text-center transition-all hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244C3A] ${shadeClass} ${
                          isJustCompleted ? 'animate-gentle-pop ring-2 ring-[#E9BD68]' : ''
                        }`}
                      >
                        <EmblemIcon
                          emblem={record.emblem}
                          className="h-4 w-4 transition-transform group-hover:scale-110"
                        />
                        <span className="mt-1 text-[11px] font-bold leading-none">
                          {formatINR(record.actualAmount)}
                        </span>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={day.dayNumber}
                      type="button"
                      onClick={() => onSelectDay(day)}
                      title={`Day ${day.dayNumber} (${formatDateReadable(
                        day.dateISO
                      )}) — Target ${formatINR(day.targetAmount)}`}
                      className="group flex min-h-[62px] flex-col items-center justify-center rounded-xl border border-[#E5E3D8] bg-[#F8F7F2] p-1.5 text-center transition-all hover:-translate-y-0.5 hover:border-[#244C3A] hover:bg-[#FFFFFF] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244C3A]"
                    >
                      <span className="text-[10px] font-medium text-[#858A82] group-hover:text-[#244C3A]">
                        Day {day.dayNumber}
                      </span>
                      <span className="mt-0.5 text-xs font-bold text-[#242824]">
                        {formatINR(day.targetAmount)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {days.every((day) => {
          const isCompleted = Boolean(records[day.dayNumber]);
          if (filter === 'completed') return !isCompleted;
          if (filter === 'pending') return isCompleted;
          return false;
        }) && (
          <div className="rounded-2xl border border-dashed border-[#E5E3D8] bg-[#F8F7F2] py-12 text-center">
            <p className="text-sm font-medium text-[#242824]">
              {filter === 'completed'
                ? 'No completed blocks yet. Pick any block in All or Pending to start!'
                : 'Every single block is completed! Incredible work!'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
