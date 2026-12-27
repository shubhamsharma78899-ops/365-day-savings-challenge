import type { CompletedBlockRecord, UserProfile } from '../types/savings';

const STORAGE_KEYS = {
  PROFILE: 'tuki365_profile_v1',
  RECORDS: 'tuki365_records_v1',
  RECENT_QUOTES: 'tuki365_recent_quotes_v1',
} as const;

export function loadProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    if (!parsed || typeof parsed.name !== 'string' || !parsed.name.trim()) {
      return null;
    }
    return {
      name: parsed.name.trim(),
      avatarId: typeof parsed.avatarId === 'string' ? parsed.avatarId : 'sprout',
      mascotName:
        typeof parsed.mascotName === 'string' && parsed.mascotName.trim()
          ? parsed.mascotName.trim()
          : 'TUKI',
      createdAtISO:
        typeof parsed.createdAtISO === 'string'
          ? parsed.createdAtISO
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCompletedRecords(): Record<number, CompletedBlockRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, CompletedBlockRecord>;
    if (!parsed || typeof parsed !== 'object') return {};

    const clean: Record<number, CompletedBlockRecord> = {};
    for (const [key, val] of Object.entries(parsed)) {
      const dayNum = Number(key);
      if (
        Number.isInteger(dayNum) &&
        dayNum >= 1 &&
        dayNum <= 365 &&
        val &&
        typeof val.actualAmount === 'number' &&
        Number.isFinite(val.actualAmount) &&
        val.actualAmount >= 0
      ) {
        clean[dayNum] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveCompletedRecords(
  records: Record<number, CompletedBlockRecord>
): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAllChallengeData(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.RECORDS);
    localStorage.removeItem(STORAGE_KEYS.RECENT_QUOTES);
  } catch {
    // Ignore
  }
}

export function loadRecentQuoteIndices(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECENT_QUOTES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export function saveRecentQuoteIndices(indices: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RECENT_QUOTES, JSON.stringify(indices));
  } catch {
    // Ignore
  }
}
