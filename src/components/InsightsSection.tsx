import React from 'react';
import { Award, BarChart3, CalendarDays, Download, TrendingUp } from 'lucide-react';
import type { CompletedBlockRecord, SavingsDay, SavingsStats } from '../types/savings';
import {
  exportSavingsToCSV,
  formatDateReadable,
  formatINR,
} from '../utils/savings';

interface InsightsSectionProps {
  days: SavingsDay[];
  records: Record<number, CompletedBlockRecord>;
  stats: SavingsStats;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({
  days,
  records,
  stats,
}) => {
  // Group recent calendar activity by recorded date
  const calendarHistory = React.useMemo(() => {
    const map = new Map<
      string,
      { dateKey: string; totalAmount: number; dayNumbers: number[] }
    >();
    for (const rec of Object.values(records)) {
      const entry = map.get(rec.completedDateKey) ?? {
        dateKey: rec.completedDateKey,
        totalAmount: 0,
        dayNumbers: [],
      };
      entry.totalAmount += rec.actualAmount;
      entry.dayNumbers.push(rec.dayNumber);
      map.set(rec.completedDateKey, entry);
    }
    return Array.from(map.values())
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
      .slice(0, 8);
  }, [records]);

  return (
    <section
      aria-label="Savings insights and history"
      className="grid gap-6 lg:grid-cols-2"
    >
      {/* Left: Monthly Breakdown */}
      <div className="rounded-3xl border border-[#E5E3D8] bg-[#FFFFFF] p-6 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#244C3A]" />
            <h2 className="text-lg font-bold text-[#242824]">
              Monthly Breakdown
            </h2>
          </div>
          <button
            type="button"
            onClick={() => exportSavingsToCSV(days, records)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E3D8] bg-[#F8F7F2] px-3 py-1.5 text-xs font-semibold text-[#242824] transition-colors hover:border-[#244C3A] hover:bg-[#FFFFFF]"
          >
            <Download className="h-3.5 w-3.5 text-[#244C3A]" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {stats.monthlyBreakdown.map((m) => {
            const pct = m.totalDays > 0 ? (m.completedDays / m.totalDays) * 100 : 0;
            return (
              <div key={m.monthIndex} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#242824]">
                    {m.monthName}
                  </span>
                  <span className="text-[#858A82]">
                    <strong className="font-semibold text-[#244C3A]">
                      {formatINR(m.actualSaved)}
                    </strong>{' '}
                    • {m.completedDays}/{m.totalDays} days
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1EFE7]">
                  <div
                    className="h-full rounded-full bg-[#244C3A] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Key Highlights + Calendar Activity History */}
      <div className="flex flex-col gap-6">
        {/* Summary Metrics */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E3D8] bg-[#FFFFFF] p-5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#858A82]">
              <Award className="h-4 w-4 text-[#E9BD68]" />
              <span>Best Saving Day</span>
            </div>
            {stats.bestSavingDay ? (
              <>
                <p className="mt-2 text-xl font-bold text-[#242824]">
                  {formatINR(stats.bestSavingDay.totalAmount)}
                </p>
                <p className="mt-0.5 text-xs text-[#858A82]">
                  {formatDateReadable(stats.bestSavingDay.dateKey)} (
                  {stats.bestSavingDay.blocksCount}{' '}
                  {stats.bestSavingDay.blocksCount === 1 ? 'block' : 'blocks'})
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-[#858A82]">No activity yet</p>
            )}
          </div>

          <div className="rounded-2xl border border-[#E5E3D8] bg-[#FFFFFF] p-5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#858A82]">
              <TrendingUp className="h-4 w-4 text-[#244C3A]" />
              <span>Average / Block</span>
            </div>
            <p className="mt-2 text-xl font-bold text-[#242824]">
              {formatINR(Math.round(stats.averagePerCompletedBlock))}
            </p>
            <p className="mt-0.5 text-xs text-[#858A82]">
              Across {stats.activeCalendarDays} active calendar{' '}
              {stats.activeCalendarDays === 1 ? 'day' : 'days'}
            </p>
          </div>
        </div>

        {/* Calendar-based Daily Activity History */}
        <div className="flex-1 rounded-3xl border border-[#E5E3D8] bg-[#FFFFFF] p-6 shadow-2xs">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#244C3A]" />
            <h2 className="text-lg font-bold text-[#242824]">
              Recent Calendar Activity
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-[#858A82]">
            Real calendar dates when you recorded savings (multiple blocks allowed per day).
          </p>

          {calendarHistory.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-[#E5E3D8] bg-[#F8F7F2] p-6 text-center text-xs text-[#858A82]">
              Your daily saving log will appear here once you complete your first block.
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-[#F1EFE7]">
              {calendarHistory.map((item) => (
                <li
                  key={item.dateKey}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#242824]">
                      {formatDateReadable(item.dateKey)}
                    </p>
                    <p className="text-xs text-[#858A82]">
                      Completed Day{item.dayNumbers.length > 1 ? 's' : ''}{' '}
                      {item.dayNumbers
                        .slice()
                        .sort((a, b) => a - b)
                        .map((n) => `#${n}`)
                        .join(', ')}
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#DCEAD9] px-2.5 py-1 text-xs font-bold text-[#1E4031]">
                    +{formatINR(item.totalAmount)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
