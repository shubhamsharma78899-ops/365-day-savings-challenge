import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AVATARS, UserAvatar } from '../assets/avatars';
import { TukiMascot } from '../assets/TukiMascot';
import type { UserProfile } from '../types/savings';

interface OnboardingPageProps {
  onComplete: (profile: UserProfile) => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [selectedAvatarId, setSelectedAvatarId] = useState(AVATARS[0].id);
  const [touched, setTouched] = useState(false);

  const trimmedName = name.trim();
  const isNameValid = trimmedName.length >= 1 && trimmedName.length <= 32;
  const showError = touched && !isNameValid;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!isNameValid) return;

    onComplete({
      name: trimmedName,
      avatarId: selectedAvatarId,
      mascotName: 'TUKI',
      createdAtISO: new Date().toISOString(),
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8F7F2] px-4 py-10">
      <div className="w-full max-w-xl rounded-3xl border border-[#E5E3D8] bg-[#FFFFFF] p-6 shadow-sm sm:p-10">
        {/* Top Mascot & Brand */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E5E3D8] bg-[#F8F7F2] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#244C3A]">
            <span>2027 CHALLENGE</span>
            <span className="text-[#858A82]">•</span>
            <span>₹1 TO ₹365</span>
          </div>

          <TukiMascot mood="celebrating" size={112} className="my-1" />

          <h1 className="font-serif-display mt-2 text-3xl text-[#242824] sm:text-4xl">
            Small steps. Big savings.
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#858A82]">
            Meet <strong className="font-semibold text-[#244C3A]">TUKI</strong>, your
            2027 savings companion. Save ₹66,795 across 365 blocks—in{' '}
            <span className="font-medium text-[#242824]">any order</span> that fits
            your week.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-7">
          {/* Step 1: Name */}
          <div>
            <label
              htmlFor="onboarding-name"
              className="block text-sm font-semibold text-[#242824]"
            >
              What should we call you?
            </label>
            <input
              id="onboarding-name"
              type="text"
              value={name}
              maxLength={32}
              autoFocus
              placeholder="Enter your first name or nickname"
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched(true)}
              aria-invalid={showError}
              aria-describedby={showError ? 'name-error' : undefined}
              className={`mt-2 w-full rounded-xl border bg-[#F8F7F2] px-4 py-3 text-base text-[#242824] placeholder:text-[#858A82]/70 focus:bg-white focus:outline-none focus:ring-2 ${
                showError
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-[#E5E3D8] focus:border-[#244C3A] focus:ring-[#A9BEA8]/40'
              }`}
            />
            {showError && (
              <p id="name-error" className="mt-1.5 text-xs font-medium text-red-600">
                Please enter a name (1–32 characters) to personalize your tracker.
              </p>
            )}
          </div>

          {/* Step 2: 10 Cartoon Avatars */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#242824]">
                Pick your avatar
              </span>
              <span className="text-xs text-[#858A82]">10 characters</span>
            </div>

            <div
              role="radiogroup"
              aria-label="Choose your profile avatar"
              className="mt-3 grid grid-cols-5 gap-3 sm:gap-4"
            >
              {AVATARS.map((avatar) => {
                const isSelected = avatar.id === selectedAvatarId;
                return (
                  <button
                    key={avatar.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={`Select ${avatar.label} avatar`}
                    onClick={() => setSelectedAvatarId(avatar.id)}
                    className={`group relative flex flex-col items-center rounded-2xl p-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244C3A] ${
                      isSelected
                        ? 'bg-[#244C3A]/10 ring-2 ring-[#244C3A]'
                        : 'hover:bg-[#F8F7F2]'
                    }`}
                  >
                    <UserAvatar avatarId={avatar.id} size={56} />
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#244C3A] text-white shadow-sm">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#244C3A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B3B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244C3A]"
          >
            <span>Start My 2027 Challenge</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
