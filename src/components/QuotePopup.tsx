import React from 'react';
import { Sparkles } from 'lucide-react';
import { TukiMascot } from '../assets/TukiMascot';
import type { CompletionEmblem, MilestoneTier } from '../types/savings';
import { formatINR } from '../utils/savings';
import { EmblemIcon } from './SavingsGrid';
import { ModalDialog } from './ModalDialog';

export interface CompletionCelebration {
  dayNumber: number;
  actualAmount: number;
  emblem: CompletionEmblem;
  quote: string;
  milestoneReached: MilestoneTier;
}

interface QuotePopupProps {
  celebration: CompletionCelebration | null;
  mascotName: string;
  onClose: () => void;
}

export const QuotePopup: React.FC<QuotePopupProps> = ({
  celebration,
  mascotName,
  onClose,
}) => {
  if (!celebration) return null;

  return (
    <ModalDialog
      open={Boolean(celebration)}
      onClose={onClose}
      labelledBy="quote-popup-title"
      title={`Day ${celebration.dayNumber} Complete!`}
      subtitle={`${formatINR(celebration.actualAmount)} recorded`}
      maxWidthClass="max-w-sm"
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center">
          <TukiMascot mood="celebrating" size={112} />
          <span className="absolute -top-1 -right-2 flex h-9 w-9 items-center justify-center rounded-full border border-[#8FB08C] bg-[#DCEAD9] text-[#244C3A] shadow-sm">
            <EmblemIcon emblem={celebration.emblem} className="h-4 w-4" />
          </span>
        </div>

        {celebration.milestoneReached > 0 && (
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E9BD68]/30 px-3 py-1 text-xs font-bold text-[#7D5812]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{celebration.milestoneReached}% Challenge Milestone!</span>
          </div>
        )}

        <blockquote className="mt-4 rounded-2xl border border-[#E5E3D8] bg-[#F8F7F2] px-5 py-4">
          <p className="font-serif-display text-xl leading-snug text-[#242824]">
            “{celebration.quote}”
          </p>
          <footer className="mt-2 text-xs font-medium text-[#858A82]">
            — {mascotName} cheers you on
          </footer>
        </blockquote>

        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-[#244C3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B3B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244C3A]"
        >
          Keep Going
        </button>
      </div>
    </ModalDialog>
  );
};
