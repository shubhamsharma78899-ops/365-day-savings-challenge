import React, { useEffect, useState } from 'react';
import { AlertTriangle, Check, RotateCcw } from 'lucide-react';
import { AVATARS, UserAvatar } from '../assets/avatars';
import type { UserProfile } from '../types/savings';
import { ModalDialog } from './ModalDialog';

interface ProfileSettingsModalProps {
  open: boolean;
  profile: UserProfile;
  onClose: () => void;
  onSaveProfile: (updated: UserProfile) => void;
  onResetChallenge: () => void;
}

export const ProfileSettingsModal: React.FC<ProfileSettingsModalProps> = ({
  open,
  profile,
  onClose,
  onSaveProfile,
  onResetChallenge,
}) => {
  const [name, setName] = useState(profile.name);
  const [avatarId, setAvatarId] = useState(profile.avatarId);
  const [mascotName, setMascotName] = useState(profile.mascotName);
  const [confirmReset, setConfirmReset] = useState(false);
  const [nameError, setNameError] = useState(false);

  useEffect(() => {
    if (open) {
      setName(profile.name);
      setAvatarId(profile.avatarId);
      setMascotName(profile.mascotName);
      setConfirmReset(false);
      setNameError(false);
    }
  }, [open, profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(true);
      return;
    }
    onSaveProfile({
      ...profile,
      name: trimmed,
      avatarId,
      mascotName: mascotName.trim() || 'TUKI',
    });
    onClose();
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      labelledBy="settings-modal-title"
      title="Profile & Challenge Settings"
      subtitle="Update your name, avatar, or mascot name anytime"
      maxWidthClass="max-w-lg"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="settings-name"
            className="block text-sm font-semibold text-[#242824]"
          >
            Your Name
          </label>
          <input
            id="settings-name"
            type="text"
            maxLength={32}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setNameError(false);
            }}
            className="mt-1.5 w-full rounded-xl border border-[#E5E3D8] bg-[#F8F7F2] px-3.5 py-2.5 text-sm text-[#242824] focus:border-[#244C3A] focus:bg-white focus:outline-none"
          />
          {nameError && (
            <p className="mt-1 text-xs font-medium text-red-600">
              Name cannot be empty.
            </p>
          )}
        </div>

        {/* Mascot Name */}
        <div>
          <label
            htmlFor="settings-mascot"
            className="block text-sm font-semibold text-[#242824]"
          >
            Tortoise Mascot Name
          </label>
          <input
            id="settings-mascot"
            type="text"
            maxLength={20}
            value={mascotName}
            onChange={(e) => setMascotName(e.target.value)}
            placeholder="TUKI"
            className="mt-1.5 w-full rounded-xl border border-[#E5E3D8] bg-[#F8F7F2] px-3.5 py-2.5 text-sm text-[#242824] focus:border-[#244C3A] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Avatar Grid */}
        <div>
          <span className="block text-sm font-semibold text-[#242824]">
            Choose Avatar
          </span>
          <div className="mt-2 grid grid-cols-5 gap-2.5">
            {AVATARS.map((av) => {
              const selected = av.id === avatarId;
              return (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => setAvatarId(av.id)}
                  aria-label={`Select ${av.label} avatar`}
                  className={`relative flex items-center justify-center rounded-xl p-1.5 transition-all ${
                    selected
                      ? 'bg-[#244C3A]/10 ring-2 ring-[#244C3A]'
                      : 'hover:bg-[#F8F7F2]'
                  }`}
                >
                  <UserAvatar avatarId={av.id} size={48} />
                  {selected && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#244C3A] text-white">
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#244C3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B3B2D]"
        >
          Save Changes
        </button>

        {/* Danger Zone: Reset Challenge */}
        <div className="border-t border-[#E5E3D8] pt-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/70 px-4 py-2.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset 2027 Challenge Progress</span>
            </button>
          ) : (
            <div className="rounded-xl border border-red-300 bg-red-50 p-3.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <div>
                  <p className="text-xs font-bold text-red-900">
                    Reset all 365 blocks?
                  </p>
                  <p className="mt-0.5 text-xs text-red-700">
                    This will clear all recorded savings and streaks. Your profile stays intact.
                  </p>
                </div>
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#242824] shadow-2xs hover:bg-[#F8F7F2]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetChallenge();
                    onClose();
                  }}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Yes, Reset Challenge
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    </ModalDialog>
  );
};
