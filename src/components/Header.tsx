import React from 'react';
import { Settings } from 'lucide-react';
import { UserAvatar } from '../assets/avatars';
import { TukiMascot } from '../assets/TukiMascot';
import type { UserProfile } from '../types/savings';

interface HeaderProps {
  profile: UserProfile;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({ profile, onOpenSettings }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E3D8] bg-[#F8F7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo + Mascot */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E3D8] bg-[#FFFFFF] shadow-2xs">
            <TukiMascot mood="idle" size={34} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-[#242824]">
                {profile.mascotName} 365
              </span>
              <span className="hidden rounded-full bg-[#A9BEA8]/30 px-2 py-0.5 text-[11px] font-semibold text-[#244C3A] sm:inline-block">
                2027
              </span>
            </div>
            <p className="text-xs text-[#858A82]">Mindful savings tracker</p>
          </div>
        </div>

        {/* User Profile & Settings */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="group flex items-center gap-2.5 rounded-full border border-[#E5E3D8] bg-[#FFFFFF] py-1.5 pr-3.5 pl-1.5 transition-all hover:border-[#A9BEA8] hover:shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244C3A]"
          aria-label="Open profile and challenge settings"
        >
          <UserAvatar avatarId={profile.avatarId} size={34} />
          <span className="max-w-[120px] truncate text-sm font-semibold text-[#242824] sm:max-w-[180px]">
            {profile.name}
          </span>
          <Settings className="h-4 w-4 text-[#858A82] transition-transform group-hover:rotate-45 group-hover:text-[#244C3A]" />
        </button>
      </div>
    </header>
  );
};
