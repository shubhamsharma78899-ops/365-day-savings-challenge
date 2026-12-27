import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InsightsSection } from './components/InsightsSection';
import { OnboardingPage } from './components/OnboardingPage';
import { OverviewCards } from './components/OverviewCards';
import { ProfileSettingsModal } from './components/ProfileSettingsModal';
import { type CompletionCelebration, QuotePopup } from './components/QuotePopup';
import { SavingsGrid } from './components/SavingsGrid';
import { TransactionModal } from './components/TransactionModal';
import { pickMotivationalQuote } from './data/quotes';
import type { CompletedBlockRecord, SavingsDay, UserProfile } from './types/savings';
import {
  calculateSavingsStats,
  DEFAULT_CHALLENGE_2027,
  formatINR,
  generateChallengeDays,
  getLocalDateKey,
  getMilestoneTier,
  pickEmblemForDay,
  pickShadeForDay,
} from './utils/savings';
import {
  clearAllChallengeData,
  loadCompletedRecords,
  loadProfile,
  saveCompletedRecords,
  saveProfile,
} from './utils/storage';

export function App() {
  const days = useMemo(() => generateChallengeDays(DEFAULT_CHALLENGE_2027), []);

  const [profile, setProfile] = useState<UserProfile | null>(() => loadProfile());
  const [records, setRecords] = useState<Record<number, CompletedBlockRecord>>(() =>
    loadCompletedRecords()
  );

  const [selectedDay, setSelectedDay] = useState<SavingsDay | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [celebration, setCelebration] = useState<CompletionCelebration | null>(null);
  const [recentlyCompletedDay, setRecentlyCompletedDay] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const stats = useMemo(
    () => calculateSavingsStats(days, records),
    [days, records]
  );

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (recentlyCompletedDay === null) return;
    const timer = window.setTimeout(() => setRecentlyCompletedDay(null), 1600);
    return () => window.clearTimeout(timer);
  }, [recentlyCompletedDay]);

  const handleCompleteOnboarding = (newProfile: UserProfile) => {
    saveProfile(newProfile);
    setProfile(newProfile);
  };

  const handleSaveProfile = (updated: UserProfile) => {
    saveProfile(updated);
    setProfile(updated);
    setToastMessage('Profile updated.');
  };

  const handleSaveTransaction = (day: SavingsDay, actualAmount: number) => {
    const existing = records[day.dayNumber];
    const isNewCompletion = !existing;

    const emblem = existing?.emblem ?? pickEmblemForDay(day.dayNumber);
    const shadeIndex = existing?.shadeIndex ?? pickShadeForDay(day.dayNumber);

    const nextRecords: Record<number, CompletedBlockRecord> = {
      ...records,
      [day.dayNumber]: {
        dayNumber: day.dayNumber,
        actualAmount,
        completedAtISO: existing?.completedAtISO ?? new Date().toISOString(),
        completedDateKey: existing?.completedDateKey ?? getLocalDateKey(),
        emblem,
        shadeIndex,
      },
    };

    saveCompletedRecords(nextRecords);
    setRecords(nextRecords);
    setSelectedDay(null);

    if (isNewCompletion) {
      const nextCount = Object.keys(nextRecords).length;
      const nextPct = (nextCount / days.length) * 100;
      const prevTier = stats.milestoneReached;
      const nextTier = getMilestoneTier(nextPct);

      setRecentlyCompletedDay(day.dayNumber);
      setCelebration({
        dayNumber: day.dayNumber,
        actualAmount,
        emblem,
        quote: pickMotivationalQuote(),
        milestoneReached: nextTier > prevTier ? nextTier : 0,
      });
      setToastMessage(
        `Day ${day.dayNumber} completed — ${formatINR(actualAmount)} saved!`
      );
    } else {
      setToastMessage(
        `Updated Day ${day.dayNumber} to ${formatINR(actualAmount)}.`
      );
    }
  };

  const handleUndoTransaction = (dayNumber: number) => {
    const nextRecords = { ...records };
    delete nextRecords[dayNumber];
    saveCompletedRecords(nextRecords);
    setRecords(nextRecords);
    setSelectedDay(null);
    setToastMessage(`Day ${dayNumber} marked as pending again.`);
  };

  const handleResetChallenge = () => {
    clearAllChallengeData();
    setRecords({});
    setCelebration(null);
    setRecentlyCompletedDay(null);
    setToastMessage('2027 challenge has been reset.');
  };

  if (!profile) {
    return <OnboardingPage onComplete={handleCompleteOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#242824]">
      <Header profile={profile} onOpenSettings={() => setSettingsOpen(true)} />

      {/* Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-xl border border-[#8FB08C] bg-[#244C3A] px-4 py-2.5 text-sm font-medium text-white shadow-lg animate-gentle-pop"
        >
          <CheckCircle2 className="h-4 w-4 text-[#E9BD68]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <HeroSection
          mascotName={profile.mascotName}
          stats={stats}
          justCompleted={recentlyCompletedDay !== null}
        />

        <OverviewCards stats={stats} />

        <SavingsGrid
          days={days}
          records={records}
          monthlyBreakdown={stats.monthlyBreakdown}
          recentlyCompletedDay={recentlyCompletedDay}
          onSelectDay={(day) => setSelectedDay(day)}
        />

        <InsightsSection days={days} records={records} stats={stats} />
      </main>

      <footer className="border-t border-[#E5E3D8] py-6 text-center text-xs text-[#858A82]">
        <p>
          {profile.mascotName} 365 • 2027 Mindful Savings Challenge • Stored locally in
          your browser
        </p>
      </footer>

      <TransactionModal
        day={selectedDay}
        existingRecord={selectedDay ? records[selectedDay.dayNumber] : undefined}
        onClose={() => setSelectedDay(null)}
        onSave={handleSaveTransaction}
        onUndo={handleUndoTransaction}
      />

      <QuotePopup
        celebration={celebration}
        mascotName={profile.mascotName}
        onClose={() => setCelebration(null)}
      />

      <ProfileSettingsModal
        open={settingsOpen}
        profile={profile}
        onClose={() => setSettingsOpen(false)}
        onSaveProfile={handleSaveProfile}
        onResetChallenge={handleResetChallenge}
      />
    </div>
  );
}

export default App;
