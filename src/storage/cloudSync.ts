import { supabase } from '../lib/supabase';
import type {
  AppSettings,
  MistakeEntry,
  UnitProgressState,
  WorkbookBackupData,
  WorkbookPack,
} from '../types/workbook';

interface RemoteWorkbookRow {
  user_id: string;
  progress: UnitProgressState[];
  mistakes: MistakeEntry[];
  packs: WorkbookPack[];
  settings: AppSettings;
  updated_at: string;
}

function getTimeMs(iso?: string): number {
  if (!iso) return 0;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Losslessly merges local IndexedDB state and remote Supabase state so progress across
 * desktop and mobile devices stays synchronized without overwriting newer work.
 */
export function mergeWorkbookStates(
  local: WorkbookBackupData,
  remote: Partial<WorkbookBackupData> | null | undefined
): WorkbookBackupData {
  if (!remote) return local;

  const progressByUnit = new Map<string, UnitProgressState>();
  for (const p of local.progress ?? []) {
    progressByUnit.set(p.unitId, p);
  }
  for (const r of remote.progress ?? []) {
    const existing = progressByUnit.get(r.unitId);
    if (!existing) {
      progressByUnit.set(r.unitId, r);
      continue;
    }
    const localTs = getTimeMs(existing.updatedAt);
    const remoteTs = getTimeMs(r.updatedAt);
    const newer = remoteTs > localTs ? r : existing;
    const older = remoteTs > localTs ? existing : r;
    progressByUnit.set(r.unitId, {
      ...newer,
      bestScore: Math.max(existing.bestScore ?? 0, r.bestScore ?? 0),
      completedAt: newer.completedAt ?? older.completedAt,
    });
  }

  const mistakesByKey = new Map<string, MistakeEntry>();
  for (const m of local.mistakes ?? []) {
    mistakesByKey.set(m.itemKey, m);
  }
  for (const r of remote.mistakes ?? []) {
    const existing = mistakesByKey.get(r.itemKey);
    if (!existing) {
      mistakesByKey.set(r.itemKey, r);
      continue;
    }
    const localTs = getTimeMs(existing.lastMissedAt);
    const remoteTs = getTimeMs(r.lastMissedAt);
    const newer = remoteTs >= localTs ? r : existing;
    const maxStreak = Math.max(existing.consecutiveCorrectStreak, r.consecutiveCorrectStreak);
    const mastered = newer.mastered || (existing.mastered && remoteTs <= localTs);
    mistakesByKey.set(r.itemKey, {
      ...newer,
      errorCount: Math.max(existing.errorCount, r.errorCount),
      consecutiveCorrectStreak: mastered ? Math.max(2, maxStreak) : newer.consecutiveCorrectStreak,
      mastered,
    });
  }

  const packsById = new Map<string, WorkbookPack>();
  for (const pk of local.packs ?? []) {
    packsById.set(pk.packId, pk);
  }
  for (const pk of remote.packs ?? []) {
    packsById.set(pk.packId, pk);
  }

  const localHasAnyWork = (local.progress?.length ?? 0) > 0 || (local.mistakes?.length ?? 0) > 0;
  const mergedSettings: AppSettings = localHasAnyWork
    ? local.settings
    : remote.settings ?? local.settings;

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    progress: Array.from(progressByUnit.values()),
    mistakes: Array.from(mistakesByKey.values()),
    packs: Array.from(packsById.values()),
    settings: mergedSettings,
  };
}

export async function pullCloudState(userId: string): Promise<WorkbookBackupData | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('user_workbook_state')
    .select('user_id, progress, mistakes, packs, settings, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) return null;
  const row = data as RemoteWorkbookRow;
  return {
    schemaVersion: 1,
    exportedAt: row.updated_at,
    progress: Array.isArray(row.progress) ? row.progress : [],
    mistakes: Array.isArray(row.mistakes) ? row.mistakes : [],
    packs: Array.isArray(row.packs) ? row.packs : [],
    settings: row.settings ?? { theme: 'light', examMode: false },
  };
}

export async function pushCloudState(userId: string, snapshot: WorkbookBackupData): Promise<void> {
  if (!supabase) return;

  const { error } = await supabase.from('user_workbook_state').upsert(
    {
      user_id: userId,
      progress: snapshot.progress,
      mistakes: snapshot.mistakes,
      packs: snapshot.packs,
      settings: snapshot.settings,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );

  if (error) {
    throw error;
  }
}
