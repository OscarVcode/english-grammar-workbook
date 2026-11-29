import { supabase } from '../lib/supabase';
import { DEFAULT_LEXICAL_MASTERY } from './db';
import type {
  AppSettings,
  ExamAttemptState,
  LexicalMasteryState,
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
  exams?: ExamAttemptState[];
  lexical?: LexicalMasteryState;
  updated_at: string;
}

function getTimeMs(iso?: string): number {
  if (!iso) return 0;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : 0;
}

function mergeLexicalStates(
  local?: LexicalMasteryState,
  remote?: LexicalMasteryState
): LexicalMasteryState {
  const l = local ?? DEFAULT_LEXICAL_MASTERY;
  const r = remote ?? DEFAULT_LEXICAL_MASTERY;
  const masteredVerbIds = Array.from(new Set([...(l.masteredVerbIds ?? []), ...(r.masteredVerbIds ?? [])]));
  const masteredVocabIds = Array.from(new Set([...(l.masteredVocabIds ?? []), ...(r.masteredVocabIds ?? [])]));
  const masteredVocabSet = new Set(masteredVocabIds);
  const reviewVocabIds = Array.from(
    new Set([...(l.reviewVocabIds ?? []), ...(r.reviewVocabIds ?? [])])
  ).filter((id) => !masteredVocabSet.has(id));
  const localTs = getTimeMs(l.updatedAt);
  const remoteTs = getTimeMs(r.updatedAt);
  return {
    masteredVerbIds,
    masteredVocabIds,
    reviewVocabIds,
    updatedAt: remoteTs > localTs ? r.updatedAt : l.updatedAt || r.updatedAt,
  };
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

  const examsById = new Map<string, ExamAttemptState>();
  for (const ex of local.exams ?? []) {
    examsById.set(ex.examId, ex);
  }
  for (const r of remote.exams ?? []) {
    const existing = examsById.get(r.examId);
    if (!existing) {
      examsById.set(r.examId, r);
      continue;
    }
    const localTs = getTimeMs(existing.updatedAt);
    const remoteTs = getTimeMs(r.updatedAt);
    const newer = remoteTs > localTs ? r : existing;
    const older = remoteTs > localTs ? existing : r;
    examsById.set(r.examId, {
      ...newer,
      bestPercent: Math.max(existing.bestPercent ?? 0, r.bestPercent ?? 0),
      passed: existing.passed || r.passed,
      completedAt: newer.completedAt ?? older.completedAt,
    });
  }

  const mergedLexical = mergeLexicalStates(local.lexical, remote.lexical);

  const localHasAnyWork =
    (local.progress?.length ?? 0) > 0 ||
    (local.mistakes?.length ?? 0) > 0 ||
    (local.exams?.length ?? 0) > 0;
  const mergedSettings: AppSettings = localHasAnyWork
    ? local.settings
    : remote.settings ?? local.settings;

  return {
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    progress: Array.from(progressByUnit.values()),
    mistakes: Array.from(mistakesByKey.values()),
    packs: Array.from(packsById.values()),
    settings: mergedSettings,
    exams: Array.from(examsById.values()),
    lexical: mergedLexical,
  };
}

function isMissingColumnError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return error.code === '42703' || error.code === 'PGRST204' || Boolean(error.message?.includes('column'));
}

export async function pullCloudState(userId: string): Promise<WorkbookBackupData | null> {
  if (!supabase) return null;

  let { data, error } = await supabase
    .from('user_workbook_state')
    .select('user_id, progress, mistakes, packs, settings, exams, lexical, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error && isMissingColumnError(error)) {
    const legacy = await supabase
      .from('user_workbook_state')
      .select('user_id, progress, mistakes, packs, settings, updated_at')
      .eq('user_id', userId)
      .maybeSingle();
    data = legacy.data as typeof data;
    error = legacy.error;
  }

  if (error) {
    throw error;
  }

  if (!data) return null;
  const row = data as RemoteWorkbookRow;
  return {
    schemaVersion: 2,
    exportedAt: row.updated_at,
    progress: Array.isArray(row.progress) ? row.progress : [],
    mistakes: Array.isArray(row.mistakes) ? row.mistakes : [],
    packs: Array.isArray(row.packs) ? row.packs : [],
    settings: row.settings ?? { theme: 'light', examMode: false },
    exams: Array.isArray(row.exams) ? row.exams : [],
    lexical: row.lexical ?? { ...DEFAULT_LEXICAL_MASTERY },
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
      exams: snapshot.exams ?? [],
      lexical: snapshot.lexical ?? DEFAULT_LEXICAL_MASTERY,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );

  if (error && isMissingColumnError(error)) {
    const legacy = await supabase.from('user_workbook_state').upsert(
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
    if (legacy.error) throw legacy.error;
    return;
  }

  if (error) {
    throw error;
  }
}
