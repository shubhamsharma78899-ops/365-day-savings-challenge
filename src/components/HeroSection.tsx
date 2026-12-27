import React from 'react';
import { Shuffle } from 'lucide-react';
import { getMascotStatusMessage, TukiMascot } from '../assets/TukiMascot';
import type { SavingsStats } from '../types/savings';
import { formatINR } from '../utils/savings';

interface HeroSectionProps {
  mascotName: string;
  stats: SavingsStats;
  justCompleted: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  mascotName,
  stats,
  justCompleted,
}) => {
  const mascotStatus = getMascotStatusMessage(mascotName, stats);
  const mood = justCompleted ? 'celebrating' : mascotStatus.mood;
  const pctFormatted = stats.completionPercentage.toFixed(1);
  const amountPctFormatted = stats.amountPercentage.toFixed(1);

  return (
    <section
      aria-label="Challenge overview"
      className="rounded-3xl border border-[#E5E3D8] bg-[#FFFFFF] p-6 shadow-2xs sm:p-8"
    >
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_300px]">
        {/* Left: Copy + Progress */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1EFE7] px-3 py-1 text-xs font-medium text-[#244C3A]">
            <Shuffle className="h-3.5 w-3.5 text-[#244C3A]" />
            <span>Flexible order • Complete any day, any time</span>
          </div>

          <h1 className="font-serif-display mt-3 text-3xl tracking-tight text-[#242824] sm:text-5xl">
            Small steps. Big savings.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#858A82] sm:text-base">
            Your money journey starts with one small step. Complete the days at your
            own pace—tackle ₹300+ on a great week, or ₹10 on a quiet day.
          </p>

          {/* Progress Bar Block */}
          <div className="mt-6 rounded-2xl border border-[#E5E3D8] bg-[#F8F7F2] p-4 sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#858A82]">
                  Challenge Progress
                </span>
                <div className="mt-0.5 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-[#244C3A] sm:text-3xl">
                    {formatINR(stats.totalSaved)}
                  </span>
                  <span className="text-sm text-[#858A82]">
                    of {formatINR(stats.totalTarget)} goal
                  </span>
                </div>
              </div>

              <div className="sm:text-right">
                <span className="inline-flex items-center rounded-full bg-[#244C3A] px-3 py-1 text-xs font-semibold text-white">
                  {pctFormatted}% blocks ({stats.completedDaysCount}/365)
                </span>
                <p className="mt-1 text-xs text-[#858A82]">
                  {amountPctFormatted}% of target amount saved
                </p>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div
              className="mt-4 h-3.5 w-full overflow-hidden rounded-full bg-[#E5E3D8]"
              role="progressbar"
              aria-valuenow={Math.round(stats.completionPercentage)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="365-day challenge completion"
            >
              <div
                className="h-full rounded-full bg-[#244C3A] transition-all duration-500 ease-out"
                style={{
                  width: `${Math.min(100, Math.max(stats.completionPercentage, stats.completedDaysCount > 0 ? 1.5 : 0))}%`,
                }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#858A82]">
              <span>
                Remaining to goal:{' '}
                <strong className="font-semibold text-[#242824]">
                  {formatINR(stats.remainingAmount)}
                </strong>
              </span>
              <span>Jan 1, 2027 – Dec 31, 2027</span>
            </div>
          </div>
        </div>

        {/* Right: Tuki Tortoise Mascot Card */}
        <div
          className={`flex flex-col items-center justify-center rounded-2xl border border-[#E5E3D8] bg-[#F8F7F2] p-5 text-center transition-all ${
            stats.milestoneReached > 0 ? 'animate-milestone-glow border-[#E9BD68]' : ''
          }`}
        >
          <TukiMascot mood={mood} size={132} />
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#244C3A] shadow-2xs">
            <span>{mascotName}</span>
            {stats.milestoneReached > 0 && (
              <span className="text-[#B8862D]">• {stats.milestoneReached}% MILESTONE</span>
            )}
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#242824]/85">
            “{mascotStatus.message}”
          </p>
        </div>
      </div>
    </section>
  );
};
