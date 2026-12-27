import React from 'react';
import type { MilestoneTier, SavingsStats } from '../types/savings';

export type TukiMood =
  | 'idle'
  | 'celebrating'
  | 'milestone25'
  | 'milestone50'
  | 'milestone75'
  | 'milestone100';

interface TukiMascotProps {
  mood?: TukiMood;
  size?: number;
  className?: string;
}

export const TukiMascot: React.FC<TukiMascotProps> = ({
  mood = 'idle',
  size = 96,
  className = '',
}) => {
  const isHappy = mood !== 'idle';
  const isVictory = mood === 'milestone100';

  return (
    <svg
      viewBox="0 0 140 120"
      width={size}
      height={Math.round(size * (120 / 140))}
      className={`${isHappy ? 'animate-tuki-hop' : ''} ${className}`}
      role="img"
      aria-label="Tuki the Tortoise mascot"
    >
      {/* Ground shadow */}
      <ellipse cx="68" cy="107" rx="46" ry="6" fill="#A9BEA8" opacity="0.35" />

      {/* Back legs */}
      <rect
        x="34"
        y="84"
        width="14"
        height="20"
        rx="7"
        fill="#7E9B84"
        stroke="#242824"
        strokeWidth="2.5"
      />
      <rect
        x="76"
        y="84"
        width="14"
        height="20"
        rx="7"
        fill="#7E9B84"
        stroke="#242824"
        strokeWidth="2.5"
      />

      {/* Little tail */}
      <path
        d="M23 79 Q13 76 17 85 Q22 86 27 83 Z"
        fill="#93B098"
        stroke="#242824"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Shell base */}
      <path
        d="M24 82 C22 44, 46 28, 66 28 C88 28, 102 48, 100 82 Z"
        fill="#244C3A"
        stroke="#242824"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Geometric shell plates */}
      <polygon
        points="63,34 78,44 74,62 52,62 48,44"
        fill="#396D54"
        stroke="#E9BD68"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 74 L48 64 L76 64 L92 74"
        fill="none"
        stroke="#E9BD68"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Golden coin / emblem in center of shell */}
      <circle cx="63" cy="50" r="6.5" fill="#E9BD68" stroke="#242824" strokeWidth="1.8" />
      <text
        x="63"
        y="53.5"
        textAnchor="middle"
        fontSize="9"
        fontWeight="700"
        fill="#242824"
      >
        ₹
      </text>

      {/* Shell rim */}
      <rect
        x="22"
        y="77"
        width="80"
        height="10"
        rx="5"
        fill="#E9BD68"
        stroke="#242824"
        strokeWidth="2.5"
      />

      {/* Front legs */}
      <rect
        x="43"
        y="86"
        width="15"
        height="19"
        rx="7.5"
        fill="#93B098"
        stroke="#242824"
        strokeWidth="2.5"
      />
      <rect
        x="84"
        y="86"
        width="15"
        height="19"
        rx="7.5"
        fill="#93B098"
        stroke="#242824"
        strokeWidth="2.5"
      />

      {/* Neck & Head */}
      <path
        d="M95 75 C103 74, 108 64, 108 56 C108 46, 128 44, 130 58 C131 69, 120 77, 107 79 Z"
        fill="#A9BEA8"
        stroke="#242824"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Eyes */}
      {isHappy ? (
        <path
          d="M115 56 Q118.5 52 122 56"
          fill="none"
          stroke="#242824"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx="118.5" cy="56" r="2.7" fill="#242824" />
          <circle cx="119.5" cy="55" r="0.9" fill="#FFFFFF" />
        </>
      )}

      {/* Cheek & Smile */}
      <circle cx="114" cy="63" r="3" fill="#E89D86" opacity="0.65" />
      <path
        d="M120 65 Q124 68 127 64"
        fill="none"
        stroke="#242824"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Victory crown at 100% */}
      {isVictory && (
        <polygon
          points="109,46 112,37 117,42 122,36 126,45"
          fill="#E9BD68"
          stroke="#242824"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}

      {/* Celebration sparkles */}
      {isHappy && (
        <g fill="#E9BD68" stroke="#242824" strokeWidth="1.2">
          <path d="M104 26 L106 31 L111 33 L106 35 L104 40 L102 35 L97 33 L102 31 Z" />
          <circle cx="24" cy="36" r="3" />
          <circle cx="128" cy="32" r="2.5" />
        </g>
      )}
    </svg>
  );
};

export function getMascotStatusMessage(
  mascotName: string,
  stats: SavingsStats
): { mood: TukiMood; message: string } {
  const tier: MilestoneTier = stats.milestoneReached;

  if (tier === 100) {
    return {
      mood: 'milestone100',
      message: `${mascotName} is cheering! You completed all 365 days of 2027. Steady steps really do move mountains!`,
    };
  }
  if (tier === 75) {
    return {
      mood: 'milestone75',
      message: `Three-quarters there! ${mascotName} says the finish line is in sight — keep your own steady pace.`,
    };
  }
  if (tier === 50) {
    return {
      mood: 'milestone50',
      message: `Halfway milestone! ${mascotName} is doing a happy shell dance — 50%+ of your blocks are complete.`,
    };
  }
  if (tier === 25) {
    return {
      mood: 'milestone25',
      message: `25% complete! ${mascotName} loves how you're building a calm, consistent saving habit.`,
    };
  }
  if (stats.completedDaysCount === 0) {
    return {
      mood: 'idle',
      message: `Hi, I'm ${mascotName}! Pick any block below — ₹1 or ₹365 — whatever fits your day best.`,
    };
  }
  return {
    mood: 'idle',
    message: `Nice rhythm! ${mascotName} reminds you: pick bigger blocks on good days and tiny ones on tight days.`,
  };
}
