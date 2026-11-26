import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  AppSettings,
  CEFRLevel,
  EvaluationResult,
  MistakeEntry,
  UnitProgressState,
  WorkbookBackupData,
  WorkbookPack,
} from '../types/workbook';

interface WorkbookDBSchema extends DBSchema {
  progress: {
    key: string;
    value: UnitProgressState;
  };
  mistakes: {
    key: string;
    value: MistakeEntry;
  };
  packs: {
    key: string;
    value: WorkbookPack;
  };
  settings: {
    key: string;
    value: AppSettings;
  };
}

const DB_NAME = 'english-grammar-workbook-db';
const DB_VERSION = 1;
const SETTINGS_KEY = 'app-settings';
const FALLBACK_KEY = 'english-grammar-workbook-fallback-v1';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  examMode: false,
};

let dbPromise: Promise<IDBPDatabase<WorkbookDBSchema> | null> | null = null;

function isIndexedDBAvailable(): boolean {
  return typeof indexedDB !== 'undefined';
}

async function getDB(): Promise<IDBPDatabase<WorkbookDBSchema> | null> {
  if (!isIndexedDBAvailable()) return null;
  if (!dbPromise) {
    dbPromise = openDB<WorkbookDBSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('progress')) {
          db.createObjectStore('progress', { keyPath: 'unitId' });
        }
        if (!db.objectStoreNames.contains('mistakes')) {
          db.createObjectStore('mistakes', { keyPath: 'itemKey' });
        }
        if (!db.objectStoreNames.contains('packs')) {
          db.createObjectStore('packs', { keyPath: 'packId' });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings');
        }
      },
    }).catch(() => null);
  }
  return dbPromise;
}

interface FallbackStore {
  progress: Record<string, UnitProgressState>;
  mistakes: Record<string, MistakeEntry>;
  packs: Record<string, WorkbookPack>;
  settings: AppSettings;
}

function readFallback(): FallbackStore {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(FALLBACK_KEY) : null;
    if (raw) {
      return JSON.parse(raw) as FallbackStore;
    }
  } catch {
    // ignore storage parse errors
  }
  return {
    progress: {},
    mistakes: {},
    packs: {},
    settings: { ...DEFAULT_SETTINGS },
  };
}

function writeFallback(data: FallbackStore): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(FALLBACK_KEY, JSON.stringify(data));
    }
  } catch {
    // ignore quota errors
  }
}

export async function loadAllProgress(): Promise<UnitProgressState[]> {
  const db = await getDB();
  if (!db) return Object.values(readFallback().progress);
  return db.getAll('progress');
}

export async function saveUnitProgress(progress: UnitProgressState): Promise<void> {
  const db = await getDB();
  if (!db) {
    const store = readFallback();
    store.progress[progress.unitId] = progress;
    writeFallback(store);
    return;
  }
  await db.put('progress', progress);
}

export async function deleteUnitProgress(unitId: string): Promise<void> {
  const db = await getDB();
  if (!db) {
    const store = readFallback();
    delete store.progress[unitId];
    writeFallback(store);
    return;
  }
  await db.delete('progress', unitId);
}

export async function loadAllMistakes(): Promise<MistakeEntry[]> {
  const db = await getDB();
  if (!db) return Object.values(readFallback().mistakes);
  return db.getAll('mistakes');
}

export async function saveMistakeEntry(entry: MistakeEntry): Promise<void> {
  const db = await getDB();
  if (!db) {
    const store = readFallback();
    store.mistakes[entry.itemKey] = entry;
    writeFallback(store);
    return;
  }
  await db.put('mistakes', entry);
}

export async function deleteMistakeEntry(itemKey: string): Promise<void> {
  const db = await getDB();
  if (!db) {
    const store = readFallback();
    delete store.mistakes[itemKey];
    writeFallback(store);
    return;
  }
  await db.delete('mistakes', itemKey);
}

export async function loadCustomPacks(): Promise<WorkbookPack[]> {
  const db = await getDB();
  if (!db) return Object.values(readFallback().packs);
  return db.getAll('packs');
}

export async function saveCustomPack(pack: WorkbookPack): Promise<void> {
  const db = await getDB();
  if (!db) {
    const store = readFallback();
    store.packs[pack.packId] = pack;
    writeFallback(store);
    return;
  }
  await db.put('packs', pack);
}

export async function deleteCustomPack(packId: string): Promise<void> {
  const db = await getDB();
  if (!db) {
    const store = readFallback();
    delete store.packs[packId];
    writeFallback(store);
    return;
  }
  await db.delete('packs', packId);
}

export async function loadSettings(): Promise<AppSettings> {
  const db = await getDB();
  if (!db) return readFallback().settings ?? { ...DEFAULT_SETTINGS };
  const saved = await db.get('settings', SETTINGS_KEY);
  return saved ?? { ...DEFAULT_SETTINGS };
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  const db = await getDB();
  if (!db) {
    const store = readFallback();
    store.settings = settings;
    writeFallback(store);
    return;
  }
  await db.put('settings', settings, SETTINGS_KEY);
}

export async function exportAllData(): Promise<WorkbookBackupData> {
  const [progress, mistakes, packs, settings] = await Promise.all([
    loadAllProgress(),
    loadAllMistakes(),
    loadCustomPacks(),
    loadSettings(),
  ]);
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    progress,
    mistakes,
    packs,
    settings,
  };
}

export async function importAllData(backup: WorkbookBackupData): Promise<void> {
  if (!backup || typeof backup !== 'object' || !Array.isArray(backup.progress)) {
    throw new Error('Invalid workbook backup file.');
  }
  const db = await getDB();
  if (!db) {
    const store: FallbackStore = {
      progress: {},
      mistakes: {},
      packs: {},
      settings: backup.settings ?? { ...DEFAULT_SETTINGS },
    };
    for (const p of backup.progress ?? []) store.progress[p.unitId] = p;
    for (const m of backup.mistakes ?? []) store.mistakes[m.itemKey] = m;
    for (const pk of backup.packs ?? []) store.packs[pk.packId] = pk;
    writeFallback(store);
    return;
  }

  const tx = db.transaction(['progress', 'mistakes', 'packs', 'settings'], 'readwrite');
  await Promise.all([
    tx.objectStore('progress').clear(),
    tx.objectStore('mistakes').clear(),
    tx.objectStore('packs').clear(),
  ]);
  for (const p of backup.progress ?? []) await tx.objectStore('progress').put(p);
  for (const m of backup.mistakes ?? []) await tx.objectStore('mistakes').put(m);
  for (const pk of backup.packs ?? []) await tx.objectStore('packs').put(pk);
  if (backup.settings) {
    await tx.objectStore('settings').put(backup.settings, SETTINGS_KEY);
  }
  await tx.done;
}

export async function clearAllData(): Promise<void> {
  const db = await getDB();
  if (!db) {
    writeFallback({
      progress: {},
      mistakes: {},
      packs: {},
      settings: { ...DEFAULT_SETTINGS },
    });
    return;
  }
  const tx = db.transaction(['progress', 'mistakes', 'packs', 'settings'], 'readwrite');
  await Promise.all([
    tx.objectStore('progress').clear(),
    tx.objectStore('mistakes').clear(),
    tx.objectStore('packs').clear(),
    tx.objectStore('settings').clear(),
  ]);
  await tx.done;
}

export function buildUpdatedMistakeEntry(
  existing: MistakeEntry | undefined,
  params: {
    unitId: string;
    groupId: string;
    itemId: string;
    level: CEFRLevel;
    userAnswer: string;
    evaluation: EvaluationResult;
  }
): MistakeEntry | null {
  const itemKey = `${params.unitId}::${params.itemId}`;
  const now = new Date().toISOString();

  if (params.evaluation.isCorrect) {
    if (!existing) return null;
    const nextStreak = existing.consecutiveCorrectStreak + 1;
    return {
      ...existing,
      consecutiveCorrectStreak: nextStreak,
      mastered: nextStreak >= 2,
    };
  }

  return {
    itemKey,
    unitId: params.unitId,
    groupId: params.groupId,
    itemId: params.itemId,
    level: params.level,
    wrongAnswer: params.userAnswer,
    errorCount: (existing?.errorCount ?? 0) + 1,
    consecutiveCorrectStreak: 0,
    mastered: false,
    lastMissedAt: now,
  };
}
